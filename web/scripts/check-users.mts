import { db } from "../db/client";
import { users } from "../db/schema";

const rows = await db
  .select({
    id: users.id,
    name: users.name,
    email: users.email,
    role: users.role,
  })
  .from(users);

console.table(rows);