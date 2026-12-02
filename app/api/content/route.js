import { NextResponse } from "next/server";
import { getContent, setContent } from "../../../lib/content";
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
    !isValidList(body.projects, "title", ["type", "detail", "image"]) ||
    !isValidList(body.team, "name", ["role", "image"]) ||
    !isValidList(body.plans, "title", ["range", "description"]) ||
    !body.plans.every(
      ({ highlight }) => highlight == null || typeof highlight === "boolean",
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
