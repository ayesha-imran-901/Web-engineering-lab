import Link from "next/link";
import { db } from "@/db/client";
import { studyGroups } from "@/db/schema";
import { desc } from "drizzle-orm";
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const groups = await db
    .select()
    .from(studyGroups)
    .orderBy(desc(studyGroups.createdAt));

  return (
    <main className="groups-container">
      <h1>Study Group Finder</h1>
      <p className="intro">
        Find your study partners and learn together.
      </p>

      <div className="groups-grid">
        {groups.map((group) => (
          <div className="group-card" key={group.id}>
            <h2>{group.subject}</h2>
            <h3>{group.topic}</h3>
            <p>{group.description}</p>
            <p>Available Seats: {group.seats}</p>
            <Link href={`/items/${group.id}`}>View Details</Link>
          </div>
        ))}
      </div>
    </main>
  );
}