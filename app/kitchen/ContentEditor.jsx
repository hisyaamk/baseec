"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  BarChart3,
  ExternalLink,
  FolderKanban,
  HelpCircle,
  Layers,
  Loader2,
  LogOut,
  Menu,
  Plus,
  Tag,
  Trash2,
  Upload,
  Users,
  X,
} from "lucide-react";
import {
  DEFAULT_CHALLENGES,
  DEFAULT_FAQS,
  DEFAULT_METRICS,
  DEFAULT_PLANS,
  DEFAULT_SERVICES,
} from "../components/monveo/MonveoData";
import { Avatar } from "./_markas/Avatar";
import { Button } from "./_markas/Button";
import { Drawer } from "./_markas/Drawer";
import { Input } from "./_markas/Input";
import { Toaster, toast } from "./_markas/Toast";

const sections = [
  {
    id: "project",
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
      ["bio", "Short Bio"],
      ["whatsapp", "WhatsApp Number (e.g. 628...)"],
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
      ["timeline", "Delivery Timeline (e.g. 1–2 weeks)"],
      ["deliverables", "Core Deliverables"],
      ["directAccess", "Direct Builder Access (e.g. ✓)"],
      ["dataSystems", "Data & Web GIS Support"],
      ["cmsIncluded", "Kitchen CMS & Handoff"],
      ["support", "Post-Delivery Support"],
    ],
  },
  {
    id: "challenges",
    key: "challenges",
    title: "Challenges",
    icon: AlertCircle,
    destination: { label: "Challenges", href: "/#challenges" },
    summary: ["Description", "description"],
    item: "Challenge Card",
    name: "title",
    image: "Background Image",
    fields: [
      ["title", "Card Title"],
      ["description", "Description"],
    ],
  },
  {
    id: "services",
    key: "services",
    title: "Services",
    icon: Layers,
    destination: { label: "Services", href: "/#services" },
    summary: ["Subtitle", "subtitle"],
    item: "Service Pillar",
    name: "title",
    image: "Card Image",
    fields: [
      ["title", "Title"],
      ["subtitle", "Subtitle"],
      ["description", "Description"],
    ],
  },
  {
    id: "metrics",
    key: "metrics",
    title: "Metrics",
    icon: BarChart3,
    destination: { label: "Metrics", href: "/#metrics" },
    summary: ["Stat", "value"],
    item: "Metric",
    name: "title",
    fields: [
      ["title", "Description"],
      ["prefix", "Prefix (e.g. <)"],
      ["value", "Number Value"],
      ["suffix", "Suffix (e.g. wk, pillars)"],
    ],
  },
  {
    id: "faqs",
    key: "faqs",
    title: "FAQs",
    icon: HelpCircle,
    destination: { label: "FAQ", href: "/#faq" },
    summary: ["Answer", "answer"],
    item: "FAQ",
    name: "question",
    fields: [
      ["question", "Question"],
      ["answer", "Answer"],
    ],
  },
];

const starterTemplates = {
  plans: DEFAULT_PLANS,
  challenges: DEFAULT_CHALLENGES,
  services: DEFAULT_SERVICES,
  metrics: DEFAULT_METRICS,
  faqs: DEFAULT_FAQS,
};
const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const roundControl = `inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-surface text-ink transition-colors hover:bg-subtle ${focus}`;
const navDrawer = "kitchen-navigation";
const editorDialog = "kitchen-editor";
const notice = (title, description, variant = "success") =>
  toast({ title, description, variant });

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
function EntryCard({ section, entry, index, onEdit, disabled }) {
  const title = entry[section.name]?.trim() || `Untitled ${section.item}`;
  const Icon = section.icon;
  const highlighted =
    section.key === "projects"
      ? index === 0
      : section.key === "plans" && entry.highlight;

  return (
    <li
      className={`relative min-w-0 rounded-[28px] p-5 ${highlighted ? "bg-(--kitchen-lime) text-(--kitchen-lime-ink)" : "bg-surface text-ink"}`}
    >
      <div className="flex min-w-0 items-center gap-3 pr-10">
        {section.key === "team" ? (
          <Avatar name={title} src={entry.image} alt="" size="lg" />
        ) : (
          <span
            className={`grid size-11 shrink-0 place-items-center rounded-2xl ${highlighted ? "bg-white/80" : "bg-subtle"}`}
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
          aria-haspopup="dialog"
          onClick={onEdit}
          disabled={disabled}
        >
          <ArrowUpRight size={19} aria-hidden="true" />
        </button>
      </span>
      {section.key === "plans" && entry.description?.trim() && (
        <p
          className={`mt-4 line-clamp-2 text-sm leading-relaxed ${highlighted ? "text-(--kitchen-lime-ink)/85" : "text-muted"}`}
        >
          {entry.description.trim()}
        </p>
      )}
      {section.key === "plans" && (entry.timeline?.trim() || entry.deliverables?.trim()) && (
        <div
          className={`mt-3 flex flex-wrap gap-1.5 text-xs ${highlighted ? "text-(--kitchen-lime-ink)" : "text-muted"}`}
        >
          {entry.timeline?.trim() && (
            <span className={`rounded-full px-2.5 py-0.5 font-medium ${highlighted ? "bg-white/70" : "bg-subtle"}`}>
              {entry.timeline.trim()}
            </span>
          )}
          {entry.deliverables?.trim() && (
            <span className={`rounded-full px-2.5 py-0.5 font-medium ${highlighted ? "bg-white/70" : "bg-subtle"}`}>
              {entry.deliverables.trim()}
            </span>
          )}
        </div>
      )}
      <dl className="mt-6 flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <dt
            className={`text-xs ${highlighted ? "text-(--kitchen-lime-ink)" : "text-muted"}`}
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

function ItemEditor({ section, initial, index, onApply, onRemove, onClose }) {
  const dialogRef = useRef(null);
  const firstField = useRef(null);
  const [draft, setDraft] = useState(initial);
  const [featured, setFeatured] = useState(false);
  const [nameError, setNameError] = useState("");
  const [pending, setPending] = useState("");
  const [uploadStatus, setUploadStatus] = useState(null);
  const [saveError, setSaveError] = useState("");
  const creating = index === null;
  const title = `${creating ? "Add" : "Edit"} ${section.item}`;
  const dirty = draft !== initial || featured;
  const progress = {
    upload: "Uploading image…",
    save: "Saving…",
    remove: "Removing…",
  }[pending];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) {
      dialog.showModal();
      if (window.matchMedia("(pointer: fine)").matches)
        firstField.current?.focus();
    }
  }, []);

  useEffect(() => {
    if (!dirty) return;
    function warn(event) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function update(key, value) {
    setDraft((current) => ({ ...current, [key]: value }));
    if (key === section.name) setNameError("");
  }

  async function upload(file) {
    const body = new FormData();
    body.append("file", file);
    setPending("upload");
    setUploadStatus(null);

    try {
      const { url } = await request("/api/upload", { method: "POST", body });
      update("image", url);
      setUploadStatus({ text: "Image uploaded." });
    } catch (error) {
      setUploadStatus({ text: error.message, error: true });
    } finally {
      setPending("");
    }
  }

  async function persist(action, save, closeReason = "") {
    setSaveError("");
    setPending(action);
    try {
      await save();
      dialogRef.current.close(closeReason);
    } catch (error) {
      setSaveError(error.message);
    } finally {
      setPending("");
    }
  }

  function submit(event) {
    event.preventDefault();
    if (pending) return;
    const name = draft[section.name]?.trim();
    if (!name) {
      setNameError(`Enter a name for this ${section.item.toLowerCase()}.`);
      firstField.current?.focus();
      return;
    }
    void persist("save", () =>
      onApply({ ...draft, [section.name]: name }, featured),
    );
  }

  function remove() {
    const name = initial[section.name]?.trim() || section.item;
    if (window.confirm(`Remove “${name}” from the landing page?`))
      void persist("remove", onRemove, "removed");
  }

  return (
    <dialog
      ref={dialogRef}
      id={editorDialog}
      aria-labelledby="kitchen-editor-title"
      onCancel={(event) => {
        if (pending) event.preventDefault();
      }}
      onClose={onClose}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto overscroll-contain rounded-[28px] bg-surface text-ink shadow-overlay backdrop:bg-black/40"
    >
      <form onSubmit={submit} noValidate className="grid gap-4 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <h2
            id="kitchen-editor-title"
            className="text-balance text-xl font-semibold tracking-tight"
          >
            {title}
          </h2>
          <button
            type="button"
            aria-label="Close"
            className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-subtle hover:bg-line disabled:opacity-50 ${focus}`}
            onClick={() => dialogRef.current.close()}
            disabled={Boolean(pending)}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <fieldset className="grid min-w-0 gap-3" disabled={Boolean(pending)}>
          <legend className="sr-only">{section.item} fields</legend>
          {section.fields.map(([key, label]) =>
            key === "detail" || key === "description" || key === "answer" || key === "bio" ? (
              <label key={key} className="grid gap-1.5 text-sm font-medium">
                {label}
                <textarea
                  name={key}
                  rows={3}
                  autoComplete="off"
                  value={draft[key] ?? ""}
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
                required={key === section.name}
                error={key === section.name ? nameError : undefined}
                autoComplete="off"
                value={draft[key] ?? ""}
                onChange={(event) => update(key, event.target.value)}
              />
            ),
          )}
          {section.image && (
            <div className="grid min-w-0 gap-2">
              {section.key === "projects" && draft.image && (
                <img
                  src={draft.image}
                  alt=""
                  width="480"
                  height="270"
                  className="aspect-video max-h-36 w-full rounded-2xl bg-subtle object-contain"
                />
              )}
              <Input
                label={section.image}
                name="image"
                autoComplete="off"
                value={draft.image ?? ""}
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
                name="highlight"
                className={focus}
                checked={Boolean(draft.highlight)}
                onChange={(event) => update("highlight", event.target.checked)}
              />
              Highlight This Plan
            </label>
          )}
          {section.key === "projects" && index !== 0 && (
            <label className="inline-flex min-h-10 w-fit items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                name="featured"
                className={focus}
                checked={featured}
                onChange={(event) => setFeatured(event.target.checked)}
              />
              Set as Featured
            </label>
          )}
        </fieldset>
        <p
          role="status"
          className={`text-sm empty:hidden ${uploadStatus?.error ? "text-danger" : "text-muted"}`}
        >
          {progress || uploadStatus?.text}
        </p>
        {saveError && (
          <p role="alert" className="text-sm text-danger">
            {saveError}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-line pt-4">
          {!creating && (
            <Button
              variant="ghost"
              className="mr-auto rounded-full! text-danger"
              onClick={remove}
              disabled={Boolean(pending)}
            >
              <Trash2 size={15} aria-hidden="true" />{" "}
              {pending === "remove" ? "Removing…" : "Remove"}
            </Button>
          )}
          <Button
            variant="secondary"
            className="rounded-full!"
            onClick={() => dialogRef.current.close()}
            disabled={Boolean(pending)}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="rounded-full!"
            disabled={Boolean(pending)}
          >
            {pending === "save" && (
              <Loader2
                size={16}
                className="motion-safe:animate-spin"
                aria-hidden="true"
              />
            )}
            {pending === "save"
              ? progress
              : creating
                ? title
                : `Save ${section.item}`}
          </Button>
        </div>
      </form>
    </dialog>
  );
}

function SectionNavigation({ section, rail, close, onSignOut, busy }) {
  const item = `flex min-h-12 items-center gap-3 rounded-full transition-colors ${focus} ${rail ? "w-12 justify-center" : "w-full px-4 text-left text-sm font-medium"}`;
  const idle = "bg-surface text-ink hover:bg-subtle";

  return (
    <div className="grid gap-3">
      <nav aria-label="Landing page sections" className="grid gap-2">
        {sections.map(({ id, title, icon: Icon }) => (
          <Link
            key={id}
            href={`/kitchen/${id}`}
            title={rail ? title : undefined}
            aria-current={section.id === id ? "page" : undefined}
            onNavigate={close}
            className={`${item} ${section.id === id ? "bg-primary text-on-primary hover:bg-primary-strong" : idle}`}
          >
            <Icon size={20} aria-hidden="true" />
            <span className={rail ? "sr-only" : undefined}>{title}</span>
          </Link>
        ))}
      </nav>
      <div aria-hidden="true" className="h-px bg-line" />
      <div className="grid gap-2">
        <a
          href={section.destination.href}
          target="_blank"
          rel="noopener noreferrer"
          title={rail ? "View on Landing Page" : undefined}
          className={`${item} ${idle}`}
        >
          <ExternalLink size={19} aria-hidden="true" />
          <span className={rail ? "sr-only" : undefined}>
            View {section.destination.label} on Landing Page
          </span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <button
          type="button"
          title={rail ? "Sign Out" : undefined}
          className={`${item} ${idle} disabled:opacity-50`}
          onClick={onSignOut}
          disabled={busy}
        >
          <LogOut size={19} aria-hidden="true" />
          <span className={rail ? "sr-only" : undefined}>Sign Out</span>
        </button>
      </div>
    </div>
  );
}

export default function ContentEditor({ sectionId }) {
  const section = sections.find(({ id }) => id === sectionId);
  const [entries, setEntries] = useState(null);
  const [signingOut, setSigningOut] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [editor, setEditor] = useState(null);
  const addButton = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    request("/api/content?editor", { signal: controller.signal })
      .then((content) => {
        const items = content[section.key];
        setEntries(Array.isArray(items) ? items : []);
      })
      .catch((error) => {
        if (!controller.signal.aborted) setLoadError(error.message);
      });
    return () => controller.abort();
  }, [section.key]);

  function openEditor(index = null) {
    if (index !== null) {
      setEditor({ index, initial: entries[index] });
      return;
    }
    const initial = Object.fromEntries(
      section.fields.map(([key]) => [key, ""]),
    );
    if (section.image) initial.image = "";
    if (section.key === "plans") initial.highlight = false;
    setEditor({ index, initial });
  }

  async function saveEntries(items, message) {
    await request("/api/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ section: section.key, previous: entries, items }),
    });
    setEntries(items);
    notice(message, "The landing page now uses the saved content.");
  }

  function applyEntry(entry, featured) {
    const { index } = editor;
    let items;
    if (featured) {
      items = [entry, ...entries.filter((_, itemIndex) => itemIndex !== index)];
    } else if (index === null) {
      items = [...entries, entry];
    } else {
      items = entries.map((item, itemIndex) =>
        itemIndex === index ? entry : item,
      );
    }
    return saveEntries(
      items,
      index === null ? `${section.item} added` : `${section.item} saved`,
    );
  }

  function removeEntry() {
    return saveEntries(
      entries.filter((_, index) => index !== editor.index),
      `${section.item} removed`,
    );
  }

  async function signOut() {
    setSigningOut(true);
    try {
      await request("/api/auth", { method: "DELETE" });
      window.location.replace("/kitchen/login");
    } catch (error) {
      notice("Could Not Sign Out", error.message, "danger");
      setSigningOut(false);
    }
  }

  return (
    <>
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

      <div className="mx-auto grid max-w-[100rem] grid-cols-1 gap-5 px-4 py-6 lg:grid-cols-[48px_minmax(0,1fr)] lg:gap-6 lg:px-6">
        <aside className="hidden lg:block" aria-label="Kitchen sidebar">
          <div className="sticky top-6 grid gap-5">
            <img
              src="/img/mark-baseec.svg"
              width="42"
              height="42"
              alt="Baseec Kitchen"
              className="mx-auto"
            />
            <SectionNavigation
              section={section}
              rail
              onSignOut={signOut}
              busy={signingOut}
            />
          </div>
        </aside>

        <main id="kitchen-main" tabIndex={-1} className="min-w-0 scroll-mt-4">
          <div className="mb-7 flex min-w-0 flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-3">
              <div className="lg:hidden">
                <Drawer
                  id={navDrawer}
                  title="Baseec Kitchen"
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
                    section={section}
                    close={() => document.getElementById(navDrawer)?.close()}
                    onSignOut={signOut}
                    busy={signingOut}
                  />
                </Drawer>
              </div>
              <h1 className="min-w-0 text-balance text-[clamp(1.625rem,5.4vw,3.5rem)] leading-none font-extrabold tracking-[0.1em] uppercase">
                {section.title}
              </h1>
            </div>
            <Button
              ref={addButton}
              className="rounded-full!"
              aria-haspopup="dialog"
              onClick={() => openEditor()}
              disabled={!entries || signingOut}
            >
              <Plus size={16} aria-hidden="true" /> Add {section.item}
            </Button>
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
          ) : !entries ? (
            <p role="status" className="text-muted">
              Loading content…
            </p>
          ) : entries.length === 0 ? (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] border border-dashed border-line p-6 text-muted">
              <p>No entries yet.</p>
              {starterTemplates[section.key] && (
                <Button
                  variant="secondary"
                  className="rounded-full!"
                  onClick={() =>
                    saveEntries(
                      starterTemplates[section.key],
                      `Default ${section.title.toLowerCase()} loaded`,
                    ).catch((error) => notice("Could Not Load Defaults", error.message, "danger"))
                  }
                  disabled={signingOut}
                >
                  Load Default {section.title}
                </Button>
              )}
            </div>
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
                  onEdit={() => openEditor(index)}
                  disabled={signingOut}
                />
              ))}
            </ul>
          )}
        </main>
      </div>
      {editor && (
        <ItemEditor
          section={section}
          initial={editor.initial}
          index={editor.index}
          onApply={applyEntry}
          onRemove={removeEntry}
          onClose={(event) => {
            const removed = event.currentTarget.returnValue === "removed";
            setEditor(null);
            if (removed)
              requestAnimationFrame(() => addButton.current?.focus());
          }}
        />
      )}
      <Toaster />
    </>
  );
}
