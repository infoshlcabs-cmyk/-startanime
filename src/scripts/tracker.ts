type Store = {
  v: 1;
  checked: Record<string, true>;
  touchedAt: Record<string, number>;
};

type ContinueEntry = { id: string; title: string };
type ContinueFranchise = {
  slug: string;
  name: string;
  essential: ContinueEntry[];
  ids?: string[];
  entries: { id: string; title: string; franchise: string; slug: string }[];
};

const KEY = "startanime.progress.v1";

function emptyStore(): Store {
  return { v: 1, checked: {}, touchedAt: {} };
}

function load(): Store {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyStore();
    const data = JSON.parse(raw) as Store;
    if (!data || data.v !== 1 || typeof data.checked !== "object") return emptyStore();
    data.touchedAt = data.touchedAt || {};
    return data;
  } catch {
    return emptyStore();
  }
}

function save(store: Store) {
  localStorage.setItem(KEY, JSON.stringify(store));
}

function encodeBackup(store: Store): string {
  const json = JSON.stringify({ v: 1, checked: store.checked });
  return `SA1.${btoa(unescape(encodeURIComponent(json)))
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replace(/=+$/, "")}`;
}

function decodeBackup(code: string): Store {
  const trimmed = code.trim();
  if (!trimmed.startsWith("SA1.")) throw new Error("That code does not start with SA1.");
  const b64 = trimmed.slice(4).replaceAll("-", "+").replaceAll("_", "/");
  const pad = b64.length % 4 === 0 ? "" : "=".repeat(4 - (b64.length % 4));
  let data: { v?: number; checked?: Record<string, true> };
  try {
    const json = decodeURIComponent(escape(atob(b64 + pad)));
    data = JSON.parse(json) as { v?: number; checked?: Record<string, true> };
  } catch {
    throw new Error("That code could not be read.");
  }
  if (data.v !== 1 || !data.checked || typeof data.checked !== "object") {
    throw new Error("That code could not be read.");
  }
  const checked: Record<string, true> = {};
  for (const [id, on] of Object.entries(data.checked)) {
    if (on === true && /^[a-z0-9-]{3,80}$/.test(id)) checked[id] = true;
  }
  return { v: 1, checked, touchedAt: {} };
}

function activeView(): string {
  const pressed = document.querySelector<HTMLButtonElement>(".views button[aria-pressed='true']");
  return pressed?.dataset.view || "essential";
}

function rowsFor(view: string): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>("[data-entry-views]")].filter((row) =>
    (row.dataset.entryViews || "").split(",").includes(view)
  );
}

function compactHours(minutes: number): string {
  if (!minutes || minutes <= 0) return "0";
  const hours = minutes / 60;
  if (hours >= 10) return `${Math.round(hours)}H`;
  return `${Math.round(hours * 10) / 10}H`;
}

function setStat(bar: HTMLElement, name: string, value: string) {
  const el = bar.querySelector<HTMLElement>(`[data-stat="${name}"]`);
  if (el) el.textContent = value;
}

function updateHomeStats(store: Store) {
  const bar = document.querySelector<HTMLElement>('[data-statbar="home"]');
  const dataEl = document.querySelector("#stat-catalog");
  if (!bar || !dataEl?.textContent) return;
  const items = JSON.parse(dataEl.textContent) as { id: string; minutes: number; essential: boolean }[];
  const remaining = items.filter((item) => !store.checked[item.id]);
  setStat(bar, "total", String(items.length));
  setStat(bar, "watched", String(items.length - remaining.length));
  setStat(bar, "remaining", String(remaining.length));
  setStat(bar, "essential", String(remaining.filter((item) => item.essential).length));
  setStat(bar, "hours", compactHours(remaining.reduce((sum, item) => sum + (item.minutes || 0), 0)));
}

function updateViewStats(store: Store) {
  const bar = document.querySelector<HTMLElement>('[data-statbar="view"]');
  if (!bar) return;
  const view = activeView();
  const rows = rowsFor(view);
  const done = rows.filter((row) => store.checked[row.dataset.id || ""]).length;
  const essentialLeft = rowsFor("essential").filter((row) => !store.checked[row.dataset.id || ""]).length;
  const minutes = rows
    .filter((row) => !store.checked[row.dataset.id || ""])
    .reduce((sum, row) => sum + (num(row, "minutes") || 0), 0);
  setStat(bar, "total", String(rows.length));
  setStat(bar, "watched", String(done));
  setStat(bar, "remaining", String(rows.length - done));
  setStat(bar, "essential", String(essentialLeft));
  setStat(bar, "hours", compactHours(minutes));
}

function updateProgress(store: Store) {
  updateHomeStats(store);
  updateViewStats(store);
  const view = activeView();
  const rows = rowsFor(view);
  const bar = document.querySelector<HTMLElement>("[data-progress]");
  const label = document.querySelector<HTMLElement>("[data-progress-label]");
  if (!bar || !label || rows.length === 0) return;
  const done = rows.filter((row) => store.checked[row.dataset.id || ""]).length;
  const pct = Math.round((done / rows.length) * 100);
  const fill = bar.querySelector("span");
  if (fill) fill.style.width = `${pct}%`;
  bar.setAttribute("aria-valuenow", String(pct));
  bar.setAttribute("aria-valuemax", "100");
  label.textContent = `${done} of ${rows.length} checked in this view`;
  updateCalc(store);
}

function num(row: HTMLElement, key: string): number | null {
  const raw = row.dataset[key];
  if (!raw) return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

function updateCalc(store: Store) {
  const out = document.querySelector<HTMLElement>("[data-calc-out]");
  if (!out) return;
  const view = activeView();
  const rows = rowsFor(view).filter((row) => !store.checked[row.dataset.id || ""]);
  let minutes = 0;
  let episodes = 0;
  let unknown = 0;
  for (const row of rows) {
    const runtime = num(row, "minutes");
    const eps = num(row, "episodes");
    if (runtime == null) unknown += 1;
    else minutes += runtime;
    if (eps != null) episodes += eps;
  }
  const mode = (document.querySelector<HTMLInputElement>('input[name="plan"]:checked')?.value ||
    "episodes") as string;
  const perDay = Number(document.querySelector<HTMLInputElement>("[data-per-day]")?.value || "0");
  const hoursWeek = Number(document.querySelector<HTMLInputElement>("[data-hours-week]")?.value || "0");
  const hours = Math.round((minutes / 60) * 10) / 10;
  const parts = [`About ${hours} hours left in this view`];
  if (episodes > 0) parts[0] += ` (${episodes} episode${episodes === 1 ? "" : "s"})`;
  parts[0] += ".";
  if (mode === "episodes" && perDay > 0 && episodes > 0) {
    const days = Math.ceil(episodes / perDay);
    const finish = new Date();
    finish.setDate(finish.getDate() + days);
    parts.push(
      `At ${perDay} episode${perDay === 1 ? "" : "s"} a day, that is about ${days} day${days === 1 ? "" : "s"}, finishing around ${finish.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}.`
    );
  } else if (mode === "hours" && hoursWeek > 0 && minutes > 0) {
    const weeks = minutes / 60 / hoursWeek;
    const days = Math.ceil(weeks * 7);
    const finish = new Date();
    finish.setDate(finish.getDate() + days);
    parts.push(
      `At ${hoursWeek} hour${hoursWeek === 1 ? "" : "s"} a week, that is about ${Math.max(1, Math.round(weeks * 10) / 10)} weeks, finishing around ${finish.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}.`
    );
  } else {
    parts.push("Enter a pace above to estimate a finish date.");
  }
  if (unknown > 0) {
    parts.push(
      `${unknown} ${unknown === 1 ? "entry has" : "entries have"} no published runtime and ${unknown === 1 ? "is" : "are"} left out of the estimate.`
    );
  }
  const fillerRows = rowsFor(view).filter(
    (row) => (row.dataset.tags || "").split(/\s+/).includes("filler") && !store.checked[row.dataset.id || ""]
  );
  const fillerMinutes = fillerRows.reduce((sum, row) => {
    const runtime = num(row, "minutes");
    return runtime == null ? sum : sum + runtime;
  }, 0);
  if (fillerMinutes > 0) {
    const fillerHours = Math.round((fillerMinutes / 60) * 10) / 10;
    const unverified = fillerRows.some((row) => row.dataset.fillerVerified !== "yes");
    parts.push(
      unverified
        ? `Filler-tagged rows add up to about ${fillerHours} hours. Those tags are not fully verified.`
        : `The cited filler rows add up to about ${fillerHours} hours, inside the full episode count rather than on top of it.`
    );
  }
  out.textContent = parts.join(" ");
}

function applyChecks(store: Store) {
  document.querySelectorAll<HTMLInputElement>("[data-check]").forEach((input) => {
    input.checked = Boolean(store.checked[input.dataset.check || ""]);
  });
  updateProgress(store);
}

function setView(view: string, store: Store) {
  document.documentElement.classList.add("js");
  document.querySelectorAll<HTMLButtonElement>(".views button").forEach((button) => {
    const on = button.dataset.view === view;
    button.setAttribute("aria-pressed", on ? "true" : "false");
  });
  document.querySelectorAll<HTMLElement>("[data-view-panel]").forEach((panel) => {
    panel.classList.toggle("is-on", panel.dataset.viewPanel === view);
  });
  const slug = document.body.dataset.franchise;
  if (slug) localStorage.setItem(`startanime.view.${slug}`, view);
  updateProgress(store);
}

function renderContinue(store: Store) {
  const dataEl = document.querySelector<HTMLScriptElement>("#continue-data");
  const list = document.querySelector<HTMLElement>("#continue-list");
  const empty = document.querySelector<HTMLElement>("#continue-empty");
  if (!dataEl || !list || !empty) return;
  const franchises = JSON.parse(dataEl.textContent || "[]") as ContinueFranchise[];
  const items = franchises
    .map((franchise) => {
      const mine = new Set(franchise.ids?.length ? franchise.ids : franchise.essential.map((entry) => entry.id));
      const touched = Object.entries(store.touchedAt)
        .filter(([id]) => mine.has(id))
        .map(([, at]) => at);
      const anyChecked = [...mine].some((id) => store.checked[id]);
      if (!anyChecked && touched.length === 0) return null;
      const next = franchise.essential.find((entry) => !store.checked[entry.id]);
      return {
        slug: franchise.slug,
        name: franchise.name,
        next,
        at: touched.reduce((max, n) => Math.max(max, n), 0)
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .sort((a, b) => b.at - a.at);

  list.innerHTML = "";
  if (items.length === 0) {
    empty.hidden = false;
    list.hidden = true;
    return;
  }
  empty.hidden = true;
  list.hidden = false;
  for (const item of items) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = `/watch-order/${item.slug}/`;
    a.textContent = item.next
      ? `${item.name}: next up is ${item.next.title}`
      : `${item.name}: essential path checked`;
    li.append(a);
    list.append(li);
  }
}

function renderHits(query: string) {
  const box = document.querySelector<HTMLElement>("#hits");
  const dataEl = document.querySelector<HTMLScriptElement>("#search-data");
  if (!box || !dataEl) return;
  const q = query.trim().toLowerCase();
  box.innerHTML = "";
  const empty = document.querySelector<HTMLElement>("#search-empty");
  if (q.length < 2) {
    if (empty) empty.hidden = true;
    return;
  }
  const entries = JSON.parse(dataEl.textContent || "[]") as ContinueFranchise["entries"];
  const matches = entries.filter((entry) => entry.title.toLowerCase().includes(q)).slice(0, 8);
  const anyCard = [...document.querySelectorAll<HTMLElement>("[data-franchise-card]")].some((card) => !card.hidden);
  if (empty) empty.hidden = !(q.length >= 2 && matches.length === 0 && !anyCard);
  for (const entry of matches) {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.className = "hit";
    a.href = `/watch-order/${entry.slug}/#${entry.id}`;
    a.textContent = `${entry.title} · ${entry.franchise}`;
    li.append(a);
    box.append(li);
  }
}

function boot() {
  const store = load();
  const slug = document.body.dataset.franchise;
  if (document.querySelector(".views")) {
    const saved = slug ? localStorage.getItem(`startanime.view.${slug}`) : null;
    const initial = saved && document.querySelector(`.views button[data-view="${saved}"]`) ? saved : "essential";
    setView(initial, store);
  }
  applyChecks(store);
  renderContinue(store);

  document.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    if (target.matches("[data-check]")) {
      const id = target.dataset.check || "";
      if (target.checked) store.checked[id] = true;
      else delete store.checked[id];
      store.touchedAt[id] = Date.now();
      save(store);
      applyChecks(store);
      renderContinue(store);
    }
    if (target.matches('[name="plan"], [data-per-day], [data-hours-week]')) updateCalc(store);
  });

  document.addEventListener("click", async (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const viewButton = target.closest<HTMLButtonElement>(".views button");
    if (viewButton?.dataset.view) {
      setView(viewButton.dataset.view, store);
      return;
    }
    if (target.matches("[data-export]")) {
      const code = encodeBackup(store);
      const area = document.querySelector<HTMLTextAreaElement>("[data-backup]");
      if (area) area.value = code;
      try {
        await navigator.clipboard.writeText(code);
        target.textContent = "Copied";
      } catch {
        target.textContent = "Copy from the box";
      }
    }
    if (target.matches("[data-import]")) {
      const area = document.querySelector<HTMLTextAreaElement>("[data-backup]");
      const error = document.querySelector<HTMLElement>("[data-import-error]");
      try {
        const next = decodeBackup(area?.value || "");
        store.checked = next.checked;
        store.touchedAt = Object.fromEntries(Object.keys(next.checked).map((id) => [id, Date.now()]));
        save(store);
        applyChecks(store);
        renderContinue(store);
        if (error) error.textContent = "";
      } catch (err) {
        if (error) error.textContent = err instanceof Error ? err.message : "Could not import that code.";
      }
    }
  });

  const search = document.querySelector<HTMLInputElement>("#q");
  search?.addEventListener("input", () => {
    const q = search.value.trim().toLowerCase();
    document.querySelectorAll<HTMLElement>("[data-franchise-card]").forEach((card) => {
      const name = (card.dataset.name || "").toLowerCase();
      card.hidden = q.length > 0 && !name.includes(q);
    });
    renderHits(search.value);
  });
}

boot();
