"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  ExternalLink,
  FolderKanban,
  LogOut,
  Plus,
  Save,
  Tag,
  Trash2,
  Upload,
  Users,
} from "lucide-react";
import { Avatar } from "./_markas/Avatar";
import { Button } from "./_markas/Button";
import { Input } from "./_markas/Input";
import { Toaster, toast } from "./_markas/Toast";

const sections = [
  {
    id: "projects",
    key: "projects",
    title: "Projects",
    icon: FolderKanban,
    description: "Manage the projects shown in Work on the landing page.",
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
    description: "Manage the people shown in Studio on the landing page.",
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
    description:
      "Manage the pricing and highlighted plans on the landing page.",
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

function ItemEditor({
  section,
  entry,
  index,
  update,
  remove,
  upload,
  feature,
}) {
  const title = entry[section.name]?.trim() || section.item;
  return (
    <li className="rounded-2xl border border-line bg-surface p-4 sm:p-6">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {section.key === "team" && (
            <Avatar name={title} src={entry.image} alt="" />
          )}
          <h2 className="min-w-0 wrap-anywhere font-semibold">{title}</h2>
          {section.key === "projects" && index === 0 && (
            <span className="rounded-full bg-[#d7f36c] px-2 py-1 text-xs font-semibold text-[#28340a]">
              Featured
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-1">
          {section.key === "projects" && index > 0 && (
            <Button variant="ghost" size="sm" onClick={feature}>
              Set as Featured
            </Button>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="text-danger"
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
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {section.fields.map(([key, label]) => (
          <div
            key={key}
            className={
              key === "detail" || key === "description"
                ? "sm:col-span-2"
                : undefined
            }
          >
            <Input
              label={label}
              name={key}
              autoComplete="off"
              value={entry[key] ?? ""}
              onChange={(event) => update(key, event.target.value)}
            />
          </div>
        ))}
        {section.image && (
          <div className="flex flex-wrap items-end gap-3 sm:col-span-2">
            {entry.image && section.key === "projects" && (
              <img
                src={entry.image}
                alt=""
                width="56"
                height="40"
                className="h-10 w-14 rounded-md object-cover"
              />
            )}
            <div className="min-w-0 flex-1">
              <Input
                label={section.image}
                name="image"
                autoComplete="off"
                value={entry.image ?? ""}
                onChange={(event) => update("image", event.target.value)}
              />
            </div>
            <label className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-line px-3 text-sm font-medium hover:bg-subtle focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary">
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
          <label className="inline-flex w-fit items-center gap-2 text-sm font-medium">
            <input
              type="checkbox"
              className={focus}
              checked={Boolean(entry.highlight)}
              onChange={(event) => update("highlight", event.target.checked)}
            />
            Highlight This Plan
          </label>
        )}
      </div>
    </li>
  );
}

export default function ContentEditor() {
  const tab = useSyncExternalStore(subscribeTab, readTab, () => "");
  const section = sections.find(({ id }) => id === tab) ?? sections[0];
  const [data, setData] = useState(null);
  const [saved, setSaved] = useState(null);
  const [busy, setBusy] = useState("");
  const [loadError, setLoadError] = useState("");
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

  async function save() {
    const empty = sections.find(({ key, name }) =>
      data[key].some((entry) => !entry[name]?.trim()),
    );
    if (empty) {
      window.location.hash = empty.id;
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
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <div className="flex items-center gap-2 font-semibold">
            <img src="/img/mark-baseec.svg" width="34" height="34" alt="" />
            Baseec Kitchen
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm font-medium hover:bg-subtle ${focus}`}
            >
              View Landing Page <ExternalLink size={15} aria-hidden="true" />
            </a>
            <Button
              className="size-10 px-0"
              variant="ghost"
              aria-label="Sign Out"
              title="Sign Out"
              onClick={signOut}
              disabled={Boolean(busy)}
            >
              <LogOut size={18} aria-hidden="true" />
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10 md:px-8 md:py-10">
        <nav
          aria-label="Landing page sections"
          className="flex flex-wrap content-start gap-1 md:flex-col"
        >
          {sections.map(({ id, title, icon: Icon }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={section.id === id ? "page" : undefined}
              className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium ${focus} ${section.id === id ? "bg-primary text-on-primary" : "text-muted hover:bg-subtle hover:text-ink"}`}
            >
              <Icon size={17} aria-hidden="true" /> {title}
            </a>
          ))}
        </nav>

        <main id="kitchen-main" tabIndex={-1} className="min-w-0 scroll-mt-4">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
            <div>
              <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-[2.75rem]">
                {section.title}
              </h1>
              <p className="mt-2 text-sm text-muted">{section.description}</p>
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
              className="grid gap-3 rounded-2xl border border-line bg-surface p-5"
            >
              <p>{loadError}</p>
              <Button
                className="w-fit"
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
            <fieldset className="min-w-0" disabled={Boolean(busy)}>
              <legend className="sr-only">{section.title} content</legend>
              {entries.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-line p-6 text-muted">
                  No entries yet.
                </p>
              ) : (
                <ul className="grid gap-4">
                  {entries.map((entry, index) => (
                    <ItemEditor
                      key={`${section.key}-${index}`}
                      section={section}
                      entry={entry}
                      index={index}
                      update={(key, value) => update(index, key, value)}
                      upload={(file) => upload(index, file)}
                      remove={() =>
                        editList((items) =>
                          items.filter((_, itemIndex) => itemIndex !== index),
                        )
                      }
                      feature={() =>
                        editList((items) => [
                          items[index],
                          ...items.filter(
                            (_, itemIndex) => itemIndex !== index,
                          ),
                        ])
                      }
                    />
                  ))}
                </ul>
              )}
              <Button
                variant="secondary"
                className="mt-4"
                onClick={() => {
                  const entry = Object.fromEntries(
                    section.fields.map(([key]) => [key, ""]),
                  );
                  if (section.image) entry.image = "";
                  if (section.key === "plans") entry.highlight = false;
                  editList((items) => [...items, entry]);
                }}
              >
                <Plus size={16} aria-hidden="true" /> Add {section.item}
              </Button>
            </fieldset>
          )}
        </main>
      </div>
      <Toaster />
    </div>
  );
}
