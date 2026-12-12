import { getFeedback } from "@/lib/feedback";
import { saveFeedback } from "./actions";

export default async function FeedbackPage() {
  const items = await getFeedback();

  return (
    <section>
      <h1>Send Feedback</h1>

      <form action={saveFeedback}>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" required />

        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" required />

        <button type="submit">Send</button>
      </form>

      <h2>Messages ({items.length})</h2>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <strong>{item.name}</strong>: {item.message}
          </li>
        ))}
      </ul>
    </section>
  );
}