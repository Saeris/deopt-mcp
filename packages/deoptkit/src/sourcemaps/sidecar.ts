import { readFile, rm, writeFile } from "node:fs/promises";

/**
 * Source maps for a log's scripts, kept beside the log. Vitest 5.1.1 stopped inlining
 * the map into the code its workers compile (it sends the map alongside instead), so
 * V8's `script-source` events no longer carry one. The `deoptkit/vitest` teardown
 * writes the maps here; `parseLog` reads them, so every consumer of the log
 * (`load_manifest`, `deoptkit ci --manifest`, the findings interchange) resolves alike.
 */
export const sourceMapSidecarPath = (logfile: string): string =>
  `${logfile}.sourcemaps.json`;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** Script URL -> source map JSON; empty when the log has no sidecar or it is unreadable. */
export const readSourceMapSidecar = async (
  logfile: string
): Promise<Map<string, string>> => {
  let parsed: unknown;
  try {
    parsed = JSON.parse(await readFile(sourceMapSidecarPath(logfile), "utf8"));
  } catch {
    return new Map();
  }
  if (!isRecord(parsed)) return new Map();
  return new Map(
    Object.entries(parsed).flatMap(([url, map]) =>
      typeof map === "string" ? [[url, map] as const] : []
    )
  );
};

/** Replace the log's sidecar; with no maps, remove any sidecar an earlier run left. */
export const writeSourceMapSidecar = async (
  logfile: string,
  maps: ReadonlyMap<string, string>
): Promise<void> => {
  const path = sourceMapSidecarPath(logfile);
  if (maps.size === 0) {
    await rm(path, { force: true });
    return;
  }
  await writeFile(path, JSON.stringify(Object.fromEntries(maps)));
};
