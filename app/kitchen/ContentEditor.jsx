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
  X,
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
const editorDialog = "kitchen-editor";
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
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const creating = index === null;
  const title = `${creating ? "Add" : "Edit"} ${section.item}`;
  const dirty = draft !== initial || featured;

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
    setUploading(true);
    setUploadStatus(null);

    try {
      const { url } = await request("/api/upload", { method: "POST", body });
      update("image", url);
      setUploadStatus({ text: "Image uploaded." });
    } catch (error) {
      setUploadStatus({ text: error.message, error: true });
    } finally {
      setUploading(false);
    }
  }

  function submit(event) {
    event.preventDefault();
    if (uploading) return;
    const name = draft[section.name]?.trim();
    if (!name) {
      setNameError(`Enter a name for this ${section.item.toLowerCase()}.`);
      firstField.current?.focus();
      return;
    }
    onApply({ ...draft, [section.name]: name }, featured);
    dialogRef.current.close();
  }

  function remove() {
    const name = initial[section.name]?.trim() || section.item;
    if (
      window.confirm(`Remove “${name}”? Save changes to publish the removal.`)
    ) {
      dialogRef.current.close();
      onRemove();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      id={editorDialog}
      aria-labelledby="kitchen-editor-title"
      onCancel={(event) => {
        if (uploading) event.preventDefault();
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
            disabled={uploading}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <fieldset className="grid min-w-0 gap-3" disabled={uploading}>
          <legend className="sr-only">{section.item} fields</legend>
          {section.fields.map(([key, label]) =>
            key === "detail" || key === "description" ? (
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
          {uploading ? "Uploading image…" : uploadStatus?.text}
        </p>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-line pt-4">
          {!creating && (
            <Button
              variant="ghost"
              className="mr-auto rounded-full! text-danger"
              onClick={remove}
              disabled={uploading}
            >
              <Trash2 size={15} aria-hidden="true" /> Remove
            </Button>
          )}
          <Button
            variant="secondary"
            className="rounded-full!"
            onClick={() => dialogRef.current.close()}
            disabled={uploading}
          >
            Cancel
          </Button>
          <Button type="submit" className="rounded-full!" disabled={uploading}>
            {creating ? title : "Apply Changes"}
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
          <a
            key={id}
            href={`#${id}`}
            title={rail ? title : undefined}
            aria-current={section.id === id ? "page" : undefined}
            onClick={close}
            className={`${item} ${section.id === id ? "bg-primary text-on-primary hover:bg-primary-strong" : idle}`}
          >
            <Icon size={20} aria-hidden="true" />
            <span className={rail ? "sr-only" : undefined}>{title}</span>
          </a>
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

export default function ContentEditor() {
  const tab = useSyncExternalStore(subscribeTab, readTab, () => "");
  const section = sections.find(({ id }) => id === tab) ?? sections[0];
  const [data, setData] = useState(null);
  const [saved, setSaved] = useState(null);
  const [busy, setBusy] = useState("");
  const [loadError, setLoadError] = useState("");
  const [editor, setEditor] = useState(null);
  const addButton = useRef(null);
  const dirty = data !== saved;
  const entries = data?.[section.key] ?? [];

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

  function editList(key, change) {
    setData((current) => ({
      ...current,
      [key]: change(current[key]),
    }));
  }

  function openEditor(target, index = null) {
    if (index !== null) {
      setEditor({ section: target, index, initial: data[target.key][index] });
      return;
    }
    const initial = Object.fromEntries(target.fields.map(([key]) => [key, ""]));
    if (target.image) initial.image = "";
    if (target.key === "plans") initial.highlight = false;
    setEditor({ section: target, index, initial });
  }

  function applyEntry(entry, featured) {
    const { section: target, index } = editor;
    editList(target.key, (items) => {
      if (featured)
        return [entry, ...items.filter((_, itemIndex) => itemIndex !== index)];
      if (index === null) return [...items, entry];
      return items.map((item, itemIndex) =>
        itemIndex === index ? entry : item,
      );
    });
  }

  function removeEntry() {
    const { section: target, index } = editor;
    editList(target.key, (items) =>
      items.filter((_, itemIndex) => itemIndex !== index),
    );
    requestAnimationFrame(() => addButton.current?.focus());
  }

  async function save() {
    const empty = sections.find(({ key, name }) =>
      data[key].some((entry) => !entry[name]?.trim()),
    );
    if (empty) {
      window.location.hash = empty.id;
      openEditor(
        empty,
        data[empty.key].findIndex((entry) => !entry[empty.name]?.trim()),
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
              busy={Boolean(busy)}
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
                    busy={Boolean(busy)}
                  />
                </Drawer>
              </div>
              <h1 className="min-w-0 text-balance text-[clamp(1.625rem,5.4vw,3.5rem)] leading-none font-extrabold tracking-[0.1em] uppercase">
                {section.title}
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span role="status" className="text-sm text-muted empty:hidden">
                {dirty ? "Unpublished changes" : ""}
              </span>
              <Button
                className="rounded-full!"
                variant="secondary"
                onClick={save}
                disabled={!data || !dirty || Boolean(busy)}
              >
                <Save size={16} aria-hidden="true" />
                {busy === "save" ? "Saving…" : "Save Changes"}
              </Button>
              <Button
                ref={addButton}
                className="rounded-full!"
                aria-haspopup="dialog"
                onClick={() => openEditor(section)}
                disabled={!data || Boolean(busy)}
              >
                <Plus size={16} aria-hidden="true" /> Add {section.item}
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
          ) : entries.length === 0 ? (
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
                  onEdit={() => openEditor(section, index)}
                  disabled={Boolean(busy)}
                />
              ))}
            </ul>
          )}
        </main>
      </div>
      {editor && (
        <ItemEditor
          section={editor.section}
          initial={editor.initial}
          index={editor.index}
          onApply={applyEntry}
          onRemove={removeEntry}
          onClose={() => setEditor(null)}
        />
      )}
      <Toaster />
    </div>
  );
}
