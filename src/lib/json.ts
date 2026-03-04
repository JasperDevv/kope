import fs from "node:fs/promises";
import path from "node:path";
import { cache } from "react";

export const readGeneratedJson = cache(async <T>(fileName: string): Promise<T> => {
  const filePath = path.join(process.cwd(), "src", "data", "generated", fileName);
  const raw = await fs.readFile(filePath, "utf8");
  return JSON.parse(raw) as T;
});
