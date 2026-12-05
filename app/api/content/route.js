import { NextResponse } from "next/server";
import {
  getContent,
  setContent,
  updateContentSection,
} from "../../../lib/content";
import { hasAdminSession } from "../../../lib/admin-auth";

const unauthorized = () =>
  NextResponse.json({ error: "Sign in to make changes." }, { status: 401 });
const isRecord = (value) =>
  value && typeof value === "object" && !Array.isArray(value);
const isText = (value) => value == null || typeof value === "string";

function isValidList(items, name, fields) {
  return (
    Array.isArray(items) &&
    items.every(
      (item) =>
        isRecord(item) &&
        typeof item[name] === "string" &&
        item[name].trim() &&
        fields.every((key) => isText(item[key])),
    )
  );
}

const sectionValidators = {
  projects: (items) => isValidList(items, "title", ["type", "detail", "image"]),
  team: (items) => isValidList(items, "name", ["role", "image", "bio", "whatsapp"]),
  plans: (items) =>
    isValidList(items, "title", [
      "range",
      "description",
      "timeline",
      "deliverables",
      "directAccess",
      "dataSystems",
      "cmsIncluded",
      "support",
    ]) &&
    items.every(
      ({ highlight }) => highlight == null || typeof highlight === "boolean",
    ),
  challenges: (items) => isValidList(items, "title", ["description", "image"]),
  services: (items) => isValidList(items, "title", ["subtitle", "description", "image"]),
  metrics: (items) => isValidList(items, "title", ["prefix", "value", "suffix"]),
  faqs: (items) => isValidList(items, "question", ["answer"]),
};

const requiredOnPost = ["projects", "team", "plans"];

export async function GET(request) {
  const editor = request.nextUrl.searchParams.has("editor");
  if (editor && !(await hasAdminSession(request))) return unauthorized();
  try {
    const data = await getContent({ strict: editor });
    if (data) {
      return NextResponse.json(data, {
        headers: { "Cache-Control": "no-store" },
      });
    }
  } catch (error) {
    console.error("Could not read content:", error.message);
  }
  return NextResponse.json(
    { error: "Could not load content. Try reloading." },
    { status: 503 },
  );
}

export async function POST(request) {
  if (!(await hasAdminSession(request))) return unauthorized();

  const body = await request.json().catch(() => null);
  if (
    !isRecord(body) ||
    !Object.entries(sectionValidators).every(([section, validate]) =>
      requiredOnPost.includes(section) || body[section] !== undefined
        ? validate(body[section])
        : true,
    )
  ) {
    return NextResponse.json(
      { error: "Check the names and fields in each section, then try again." },
      { status: 400 },
    );
  }

  try {
    await setContent(body);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Could not save content:", error.message);
    return NextResponse.json(
      { error: "The content store is unavailable. Try saving again." },
      { status: 503 },
    );
  }
}

export async function PATCH(request) {
  if (!(await hasAdminSession(request))) return unauthorized();

  const { section, previous, items } =
    (await request.json().catch(() => null)) ?? {};
  if (
    typeof section !== "string" ||
    !Object.hasOwn(sectionValidators, section) ||
    !Array.isArray(previous) ||
    !sectionValidators[section](items)
  ) {
    return NextResponse.json(
      { error: "Check the fields on this page and try again." },
      { status: 400 },
    );
  }

  try {
    if (!(await updateContentSection(section, previous, items))) {
      return NextResponse.json(
        {
          error:
            "This page changed in another session. Reload it and review the latest content before saving.",
        },
        { status: 409 },
      );
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Could not save content:", error.message);
    return NextResponse.json(
      { error: "The content store is unavailable. Try saving again." },
      { status: 503 },
    );
  }
}
