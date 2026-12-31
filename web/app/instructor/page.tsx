import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { bookings, slots } from "@/db/schema";
import { requireInstructor } from "@/lib/auth";
import { deleteBooking } from "./actions";

export default async function InstructorPage() {
  await requireInstructor();

  const rows = await db
    .select({
      id: bookings.id,
      student: bookings.student,
      day: slots.day,
      start: slots.start,
      room: slots.room,
    })
    .from(bookings)
    .innerJoin(slots, eq(slots.id, bookings.slotId));

  return (
    <section>
      <h1>Instructor Dashboard</h1>

      {rows.map((booking) => (
        <div key={booking.id}>
          <p>
            Booking #{booking.id}: {booking.student} - {booking.day} at{" "}
            {booking.start}, {booking.room}
          </p>

          <form action={deleteBooking}>
            <input type="hidden" name="id" value={booking.id} />
            <button type="submit">Cancel Booking</button>
          </form>
        </div>
      ))}
    </section>
  );
} 