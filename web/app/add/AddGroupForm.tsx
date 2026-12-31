"use client";

import { useActionState } from "react";
import { addStudyGroup } from "./actions";

export default function AddGroupForm() {
  const [state, formAction, isPending] = useActionState(
    addStudyGroup,
    { error: "" }
  );

  return (
    <form action={formAction}>
      <label>Subject</label>
      <input
        type="text"
        name="subject"
        placeholder="Enter subject"
        required
      />

      <label>Topic</label>
      <input
        type="text"
        name="topic"
        placeholder="Enter topic"
        required
      />

      <label>Description</label>
      <textarea
        name="description"
        placeholder="Describe your study group"
        required
      />

      <label>Available Seats</label>
      <input
        type="number"
        name="seats"
        min="1"
        required
      />

      {state.error && <p className="error-message">{state.error}</p>}

      <button type="submit" disabled={isPending}>
        {isPending ? "Creating..." : "Create Study Group"}
      </button>
    </form>
  );
}