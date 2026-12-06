import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import {
  getStorageMode,
  listSubmissions,
  updateSubmissionStatus,
  type SubmissionStatus,
} from "@/lib/submissions-store";

export async function GET() {
  const authed = await getAdminSession();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const submissions = await listSubmissions();
  return NextResponse.json({
    submissions,
    storageMode: getStorageMode(),
  });
}

export async function PATCH(request: Request) {
  const authed = await getAdminSession();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { id?: string; status?: SubmissionStatus };
  try {
    body = (await request.json()) as { id?: string; status?: SubmissionStatus };
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!body.id || (body.status !== "new" && body.status !== "called")) {
    return NextResponse.json({ error: "Invalid submission update." }, { status: 400 });
  }

  const updated = await updateSubmissionStatus(body.id, body.status);
  if (!updated) {
    return NextResponse.json({ error: "Submission not found." }, { status: 404 });
  }

  return NextResponse.json({ submission: updated });
}
