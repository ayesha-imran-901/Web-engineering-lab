import { db } from "@/db/client";
import { feedback } from "@/db/schema";
import LivePreview from "./LivePreview";

export default async function FeedbackPage() {
  const rows = await db.select().from(feedback);

  return (
    <main>
      <h1>Student Feedback</h1>
      <LivePreview />

      {rows.map((item) => (
        <div key={item.id}>
          <h2>{item.name}</h2>
          <p>{item.message}</p>
        </div>
      ))}
    </main>
  );
}