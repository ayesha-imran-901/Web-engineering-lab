"use server";

import { db } from "@/db/client";
import { studyGroups } from "@/db/schema";
import { redirect } from "next/navigation";

export async function addStudyGroup(
  _previousState: { error: string },
  formData: FormData
): Promise<{ error: string }> {
  const subject = String(formData.get("subject") || "").trim();
  const topic = String(formData.get("topic") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const seatsValue = String(formData.get("seats") || "").trim();
  const seats = Number(seatsValue);

  if (
    !subject ||
    !topic ||
    !description ||
    !seatsValue ||
    !Number.isInteger(seats) ||
    seats < 1
  ) {
    return {
      error: "Please fill in all fields with valid information.",
    };
  }

  const [group] = await db
    .insert(studyGroups)
    .values({
      subject,
      topic,
      description,
      seats,
    })
    .returning();

  redirect(`/items/${group.id}`);
}