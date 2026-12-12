import { getSlots } from "@/lib/slots";
import { BookButton } from "./BookButton";

export const metadata = {
  title: "Office Hours",
};

export default async function OfficeHoursPage() {
  const slots = await getSlots();

  return (
    <section>
      <h1>Office Hours</h1>
      <table>
        <thead>
          <tr>
            <th>Day</th>
            <th>Time</th>
            <th>Location</th>
            <th>Book</th>
          </tr>
        </thead>
        <tbody>
          {slots.map((slot) => (
            <tr key={slot.day}>
              <td>{slot.day}</td>
              <td>
                <time>{slot.start}</time> - <time>{slot.end}</time>
              </td>
              <td>{slot.room}</td>
              <td>
                <BookButton day={slot.day} />
                </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}