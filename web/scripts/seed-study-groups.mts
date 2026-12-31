import { db } from "../db/client";
import { studyGroups } from "../db/schema";

await db.insert(studyGroups).values([
  {
    subject: "Web Engineering",
    topic: "Next.js and React",
    description: "Learn Next.js, React and web development together.",
    seats: 5,
  },
  {
    subject: "Database Systems",
    topic: "SQL and Database Design",
    description: "Practice SQL, database design and queries.",
    seats: 4,
  },
  {
    subject: "Computer Architecture",
    topic: "RISC-V and Pipelining",
    description: "Study RISC-V, pipelining and processor concepts.",
    seats: 6,
  },
  {
    subject: "Operating Systems",
    topic: "Processes and Threads",
    description: "Discuss processes, threads and synchronization.",
    seats: 5,
  },
  {
    subject: "Data Structures",
    topic: "Arrays and Linked Lists",
    description: "Practice arrays, linked lists, stacks and trees.",
    seats: 4,
  },
]);

console.log("Study groups added successfully!");