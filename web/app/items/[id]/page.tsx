import { db } from "@/db/client";
import { studyGroups } from "@/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function GroupDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const groupId = Number(id);

  if (!Number.isInteger(groupId) || groupId <= 0) {
    notFound();
  }

  const [group] = await db
    .select()
    .from(studyGroups)
    .where(eq(studyGroups.id, groupId));

  if (!group) {
    notFound();
  }

  return (
    <main className="groups-container">
      <div className="group-card">
        <h1>{group.subject}</h1>
        <h3>{group.topic}</h3>
        <p>{group.description}</p>
        <p>Available Seats: {group.seats}</p>
        <p>
          Created: {group.createdAt.toLocaleDateString()}
        </p>
        <Link href="/">Back to All Groups</Link>
      </div>
    </main>
  );
}