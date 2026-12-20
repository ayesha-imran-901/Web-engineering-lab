import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export interface Feedback {
  id: number;
  name: string;
  message: string;
}

const file = path.join(process.cwd(), "data", "feedback.json");

export async function getFeedback(): Promise<Feedback[]> {
  try {
    const content = await readFile(file, "utf8");
    return JSON.parse(content) as Feedback[];
  } catch {
    return [];
  }
}

export async function addFeedback(name: string, message: string) {
  const items = await getFeedback();

  const item = {
    id: Date.now(),
    name,
    message,
  };

  items.push(item);

  await writeFile(file, JSON.stringify(items, null, 2));

  return item;
}