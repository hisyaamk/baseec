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
  team: (items) => isValidList(items, "name", ["role", "image"]),
  plans: (items) =>
    isValidList(items, "title", ["range", "description"]) &&
    items.every(
      ({ highlight }) => highlight == null || typeof highlight === "boolean",
    ),
};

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
      validate(body[section]),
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
