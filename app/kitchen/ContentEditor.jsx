"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  FolderKanban,
  LogOut,
  Menu,
  Plus,
  Save,
  Tag,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import { Avatar } from "./_markas/Avatar";
import { Button } from "./_markas/Button";
import { Drawer } from "./_markas/Drawer";
import { Input } from "./_markas/Input";
import { Toaster, toast } from "./_markas/Toast";

const sections = [
  {
    id: "projects",
    key: "projects",
    title: "Projects",
    icon: FolderKanban,
    destination: { label: "Work", href: "/#work" },
    summary: ["Category", "type"],
    item: "Project",
    name: "title",
    image: "Project Image",
    fields: [
      ["title", "Title"],
      ["type", "Category"],
      ["detail", "Description"],
    ],
  },
  {
    id: "teams",
    key: "team",
    title: "Teams",
    icon: Users,
    destination: { label: "Studio", href: "/#studio" },
    summary: ["Role", "role"],
    item: "Team Member",
    name: "name",
    image: "Profile Photo",
    fields: [
      ["name", "Name"],
      ["role", "Role"],
    ],
  },
  {
    id: "pricing-plans",
    key: "plans",
    title: "Pricing Plans",
    icon: Tag,
    destination: { label: "Pricing", href: "/#pricing" },
    summary: ["Price Range", "range"],
    item: "Pricing Plan",
    name: "title",
    fields: [
      ["title", "Plan Title"],
      ["range", "Price Range"],
      ["description", "Description"],
    ],
  },
];
const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const roundControl = `inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-surface text-ink transition-colors hover:bg-subtle ${focus}`;
const navDrawer = "kitchen-navigation";
const formatCount = new Intl.NumberFormat("en");
const notice = (title, description, variant = "success") =>
  toast({ title, description, variant });

function readTab() {
  return window.location.hash.slice(1);
}

function subscribeTab(listener) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}

async function request(url, options = {}) {
  const response = await fetch(url, options);
  if (response.status === 401) {
    window.location.assign("/kitchen/login");
    throw new Error("Your session expired. Sign in again.");
  }
  const result = await response.json().catch(() => null);
  if (!response.ok || !result)
    throw new Error(result?.error || "Try again in a moment.");
  return result;
}

// Card and navigation geometry adapted from Markas UI Pipeline. See _markas/LICENSE.
function EntryCard({ section, entry, index, selected, onSelect }) {
  const title = entry[section.name]?.trim() || `Untitled ${section.item}`;
  const Icon = section.icon;
  const highlighted =
    section.key === "projects"
      ? index === 0
      : section.key === "plans" && entry.highlight;

  return (
    <li
      className={`relative min-w-0 rounded-[28px] p-5 ${selected ? "bg-(--kitchen-lime) text-(--kitchen-lime-ink)" : "bg-surface text-ink"}`}
    >
      <div className="flex min-w-0 items-center gap-3 pr-10">
        {section.key === "team" ? (
          <Avatar name={title} src={entry.image} alt="" size="lg" />
        ) : (
          <span
            className={`grid size-11 shrink-0 place-items-center rounded-2xl ${selected ? "bg-white/80" : "bg-subtle"}`}
          >
            <Icon size={19} aria-hidden="true" />
          </span>
        )}
        <h2 className="min-w-0 wrap-anywhere text-lg leading-tight font-semibold tracking-tight">
          {title}
        </h2>
      </div>
      <span className="kitchen-card-corner absolute top-0 right-0 flex size-[54px] items-start justify-end rounded-bl-[26px] bg-canvas">
        <button
          type="button"
          className={roundControl}
          aria-label={`Edit ${title}`}
          aria-pressed={selected}
          onClick={onSelect}
        >
          <ArrowUpRight size={19} aria-hidden="true" />
        </button>
      </span>
      <dl className="mt-6 flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <dt
            className={`text-xs ${selected ? "text-(--kitchen-lime-ink)" : "text-muted"}`}
          >
            {section.summary[0]}
          </dt>
          <dd className="mt-0.5 wrap-anywhere text-sm font-medium">
            {entry[section.summary[1]]?.trim() || "—"}
          </dd>
        </div>
        {highlighted && (
          <div>
            <dt className="sr-only">Landing page placement</dt>
            <dd className="rounded-full bg-subtle px-2.5 py-1 text-xs font-semibold text-ink">
              {section.key === "projects" ? "Featured" : "Highlighted"}
            </dd>
          </div>
        )}
      </dl>
    </li>
  );
}

function ItemEditor({
  section,
  entry,
  index,
  firstField,
  update,
  remove,
  upload,
  feature,
}) {
  const title = entry[section.name]?.trim() || section.item;
  return (
    <section
      className="min-w-0 rounded-[28px] bg-surface p-4 sm:p-5"
      aria-labelledby="kitchen-edit-title"
    >
      {section.key === "projects" && entry.image && (
        <img
          src={entry.image}
          alt=""
          width="480"
          height="270"
          className="mb-4 aspect-video w-full rounded-2xl bg-subtle object-contain"
        />
      )}
      <h2 id="kitchen-edit-title" className="mb-4 text-lg font-semibold">
        Edit {section.item}
      </h2>
      <div className="grid gap-3">
        {section.fields.map(([key, label]) =>
          key === "detail" || key === "description" ? (
            <label key={key} className="grid gap-1.5 text-sm font-medium">
              {label}
              <textarea
                name={key}
                rows={3}
                autoComplete="off"
                value={entry[key] ?? ""}
                onChange={(event) => update(key, event.target.value)}
                className={`w-full resize-y rounded-md border border-line bg-surface px-3 py-2 font-normal text-ink ${focus}`}
              />
            </label>
          ) : (
            <Input
              key={key}
              ref={key === section.name ? firstField : undefined}
              label={label}
              name={key}
              autoComplete="off"
              value={entry[key] ?? ""}
              onChange={(event) => update(key, event.target.value)}
            />
          ),
        )}
        {section.image && (
          <div className="grid min-w-0 gap-2">
            <Input
              label={section.image}
              name="image"
              autoComplete="off"
              value={entry.image ?? ""}
              onChange={(event) => update("image", event.target.value)}
            />
            <label className="inline-flex min-h-10 w-fit cursor-pointer items-center gap-2 rounded-full border border-line px-3 text-sm font-medium hover:bg-subtle focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary">
              <Upload size={15} aria-hidden="true" /> Upload
              <span className="sr-only"> {section.image}</span>
              <input
                type="file"
                name="file"
                className="sr-only"
                accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  event.target.value = "";
                  if (file) upload(file);
                }}
              />
            </label>
          </div>
        )}
        {section.key === "plans" && (
          <label className="inline-flex min-h-10 w-fit items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              className={focus}
              checked={Boolean(entry.highlight)}
              onChange={(event) => update("highlight", event.target.checked)}
            />
            Highlight This Plan
          </label>
        )}
        <div className="mt-1 flex flex-wrap justify-between gap-2 border-t border-line pt-3">
          {section.key === "projects" && index > 0 && (
            <Button
              variant="secondary"
              className="rounded-full!"
              onClick={feature}
            >
              Set as Featured
            </Button>
          )}
          <Button
            variant="ghost"
            className="rounded-full! text-danger"
            onClick={() => {
              if (
                window.confirm(
                  `Remove “${title}”? Save changes to publish the removal.`,
                )
              )
                remove();
            }}
          >
            <Trash2 size={15} aria-hidden="true" /> Remove
          </Button>
        </div>
      </div>
    </section>
  );
}

function SectionNavigation({ active, rail, close }) {
  return (
    <nav
      aria-label="Landing page sections"
      className={rail ? "sticky top-6 grid gap-2" : "grid gap-2 p-1"}
    >
      {sections.map(({ id, title, icon: Icon }) => (
        <a
          key={id}
          href={`#${id}`}
          title={rail ? title : undefined}
          aria-current={active === id ? "page" : undefined}
          onClick={close}
          className={`flex min-h-12 items-center gap-3 rounded-full transition-colors ${focus} ${rail ? "w-12 justify-center" : "px-4 text-sm font-medium"} ${active === id ? "bg-primary text-on-primary hover:bg-primary-strong" : "bg-surface text-ink hover:bg-subtle"}`}
        >
          <Icon size={20} aria-hidden="true" />
          <span className={rail ? "sr-only" : undefined}>{title}</span>
        </a>
      ))}
    </nav>
  );
}

export default function ContentEditor() {
  const tab = useSyncExternalStore(subscribeTab, readTab, () => "");
  const section = sections.find(({ id }) => id === tab) ?? sections[0];
  const [data, setData] = useState(null);
  const [saved, setSaved] = useState(null);
  const [busy, setBusy] = useState("");
  const [loadError, setLoadError] = useState("");
  const [selection, setSelection] = useState({});
  const firstField = useRef(null);
  const addButton = useRef(null);
  const dirty = data !== saved;
  const entries = data?.[section.key] ?? [];
  const selectedIndex = Math.min(
    selection[section.key] ?? 0,
    entries.length - 1,
  );
  const selectedEntry = entries[selectedIndex];

  useEffect(() => {
    const controller = new AbortController();
    request("/api/content?editor", { signal: controller.signal })
      .then((content) => {
        const loaded = {
          ...content,
          ...Object.fromEntries(
            sections.map(({ key }) => [
              key,
              Array.isArray(content[key]) ? content[key] : [],
            ]),
          ),
        };
        setData(loaded);
        setSaved(loaded);
      })
      .catch((error) => {
        if (!controller.signal.aborted) setLoadError(error.message);
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function editList(change) {
    setData((current) => ({
      ...current,
      [section.key]: change(current[section.key]),
    }));
  }

  function update(index, key, value) {
    editList((items) =>
      items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [key]: value } : item,
      ),
    );
  }

  function editEntry(index, key = section.key) {
    setSelection((current) => ({ ...current, [key]: index }));
    requestAnimationFrame(() => firstField.current?.focus());
  }

  function addEntry() {
    const entry = Object.fromEntries(section.fields.map(([key]) => [key, ""]));
    if (section.image) entry.image = "";
    if (section.key === "plans") entry.highlight = false;
    editList((items) => [...items, entry]);
    editEntry(entries.length);
  }

  function removeEntry() {
    editList((items) => items.filter((_, index) => index !== selectedIndex));
    if (entries.length === 1) addButton.current?.focus();
    else editEntry(Math.min(selectedIndex, entries.length - 2));
  }

  function featureEntry() {
    editList((items) => [
      items[selectedIndex],
      ...items.filter((_, index) => index !== selectedIndex),
    ]);
    editEntry(0);
  }

  async function save() {
    const empty = sections.find(({ key, name }) =>
      data[key].some((entry) => !entry[name]?.trim()),
    );
    if (empty) {
      window.location.hash = empty.id;
      editEntry(
        data[empty.key].findIndex((entry) => !entry[empty.name]?.trim()),
        empty.key,
      );
      notice(
        "Add a name before saving",
        `Every ${empty.item.toLowerCase()} needs a name.`,
        "danger",
      );
      return;
    }
    setBusy("save");
    try {
      await request("/api/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setSaved(data);
      notice(
        "Changes published",
        "The landing page now uses the saved content.",
      );
    } catch (error) {
      notice("Could Not Save Changes", error.message, "danger");
    } finally {
      setBusy("");
    }
  }

  async function upload(index, file) {
    const body = new FormData();
    body.append("file", file);
    setBusy("upload");
    try {
      const { url } = await request("/api/upload", { method: "POST", body });
      update(index, "image", url);
      notice("Image uploaded", "Save changes to publish the image.");
    } catch (error) {
      notice("Could Not Upload Image", error.message, "danger");
    } finally {
      setBusy("");
    }
  }

  async function signOut() {
    if (dirty && !window.confirm("Sign out and discard unsaved changes?"))
      return;
    setBusy("signout");
    try {
      await request("/api/auth", { method: "DELETE" });
      window.location.replace("/kitchen/login");
    } catch (error) {
      notice("Could Not Sign Out", error.message, "danger");
      setBusy("");
    }
  }

  return (
    <div className="kitchen-theme min-h-dvh bg-canvas text-ink">
      <a
        href="#kitchen-main"
        className={`sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-20 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 ${focus}`}
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("kitchen-main")?.focus();
        }}
      >
        Skip to content
      </a>
      <header className="mx-auto flex h-20 max-w-[100rem] min-w-0 items-center gap-2 px-3 sm:gap-4 lg:px-6">
        <div className="lg:hidden">
          <Drawer
            id={navDrawer}
            title="Landing Page Sections"
            side="left"
            trigger={
              <button
                type="button"
                className={roundControl}
                aria-label="Open menu"
                aria-haspopup="dialog"
                aria-controls={navDrawer}
              >
                <Menu size={20} aria-hidden="true" />
              </button>
            }
          >
            <SectionNavigation
              active={section.id}
              close={() => document.getElementById(navDrawer)?.close()}
            />
          </Drawer>
        </div>
        <div className="flex min-w-0 shrink-0 items-center gap-2 font-bold tracking-tight">
          <img
            src="/img/mark-baseec.svg"
            width="42"
            height="42"
            alt=""
            className="size-9 sm:size-11"
          />
          <p>
            <span className="hidden sm:inline">Baseec </span>Kitchen
          </p>
        </div>

        <dl className="mx-auto hidden min-w-0 max-w-2xl flex-1 items-center justify-between gap-5 rounded-full bg-(--kitchen-night) px-6 py-2 text-(--kitchen-on-night) lg:flex">
          {sections.map(({ title, key }) => (
            <div key={key} className="flex min-w-0 items-center gap-2.5">
              <dt className="text-sm font-medium">{title}</dt>
              <dd className="grid min-h-8 min-w-8 place-items-center rounded-full bg-(--kitchen-lime) px-2 text-sm font-semibold text-(--kitchen-lime-ink) tabular-nums">
                {data ? formatCount.format(data[key].length) : "—"}
              </dd>
            </div>
          ))}
        </dl>

        <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className={roundControl}
            aria-label="View Landing Page (opens in a new tab)"
            title="View Landing Page"
          >
            <ExternalLink size={18} aria-hidden="true" />
          </a>
          <button
            type="button"
            className={`${roundControl} disabled:opacity-50`}
            aria-label="Sign Out"
            title="Sign Out"
            onClick={signOut}
            disabled={Boolean(busy)}
          >
            <LogOut size={18} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-[100rem] grid-cols-1 gap-5 px-4 pb-10 lg:grid-cols-[48px_minmax(0,1fr)] lg:gap-6 lg:px-6">
        <div className="hidden lg:block">
          <SectionNavigation active={section.id} rail />
        </div>

        <main id="kitchen-main" tabIndex={-1} className="min-w-0 scroll-mt-4">
          <div className="mb-7 flex min-w-0 flex-wrap items-end justify-between gap-x-8 gap-y-4 pt-2">
            <div className="flex min-w-0 flex-wrap items-end gap-x-4 gap-y-3">
              <h1 className="min-w-0 text-balance text-[clamp(1.625rem,5.4vw,3.5rem)] leading-none font-extrabold tracking-[0.1em] uppercase">
                {section.title}
              </h1>
              <Button
                ref={addButton}
                className="rounded-full!"
                onClick={addEntry}
                disabled={!data || Boolean(busy)}
              >
                <Plus size={16} aria-hidden="true" /> Add {section.item}
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span role="status" className="text-sm text-muted">
                {busy === "upload"
                  ? "Uploading image…"
                  : dirty
                    ? "Unpublished changes"
                    : ""}
              </span>
              <Button
                className="rounded-full!"
                variant="secondary"
                onClick={save}
                disabled={!data || !dirty || Boolean(busy)}
              >
                <Save size={16} aria-hidden="true" />{" "}
                {busy === "save" ? "Saving…" : "Save Changes"}
              </Button>
            </div>
          </div>

          {loadError ? (
            <div
              role="alert"
              className="grid max-w-lg gap-3 rounded-[28px] bg-surface p-5"
            >
              <p>{loadError}</p>
              <Button
                className="w-fit rounded-full!"
                variant="secondary"
                onClick={() => window.location.reload()}
              >
                Reload Content
              </Button>
            </div>
          ) : !data ? (
            <p role="status" className="text-muted">
              Loading content…
            </p>
          ) : (
            <div className="grid min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(300px,350px)] xl:gap-6">
              <div className="min-w-0">
                {entries.length === 0 ? (
                  <p className="rounded-[28px] border border-dashed border-line p-6 text-muted">
                    No entries yet.
                  </p>
                ) : (
                  <ul
                    aria-label={section.title}
                    className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))] gap-4"
                  >
                    {entries.map((entry, index) => (
                      <EntryCard
                        key={index}
                        section={section}
                        entry={entry}
                        index={index}
                        selected={selectedIndex === index}
                        onSelect={() => editEntry(index)}
                      />
                    ))}
                  </ul>
                )}
              </div>

              <aside
                aria-label="Content editor"
                className="grid min-w-0 grid-cols-1 gap-4"
              >
                {selectedEntry && (
                  <fieldset className="min-w-0" disabled={Boolean(busy)}>
                    <legend className="sr-only">{section.item} fields</legend>
                    <ItemEditor
                      key={section.key}
                      section={section}
                      entry={selectedEntry}
                      index={selectedIndex}
                      firstField={firstField}
                      update={(key, value) => update(selectedIndex, key, value)}
                      upload={(file) => upload(selectedIndex, file)}
                      remove={removeEntry}
                      feature={featureEntry}
                    />
                  </fieldset>
                )}
                <a
                  href={section.destination.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-between gap-3 rounded-[28px] bg-(--kitchen-night) p-5 text-(--kitchen-on-night) ring-1 ring-line hover:brightness-125 ${focus}`}
                >
                  <div>
                    <p className="font-semibold">{section.destination.label}</p>
                    <p className="text-sm text-(--kitchen-night-muted)">
                      View Section on Landing Page
                    </p>
                  </div>
                  <span className="sr-only">(opens in a new tab)</span>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </a>
              </aside>
            </div>
          )}
        </main>
      </div>
      <Toaster />
    </div>
  );
}
