/**
 * ZIP helpers
 * Internal: not re-exported from the functions index, so the public API is unchanged.
 *
 * Uses JSZip, which exceljs already depends on, so bundling output files adds no new
 * dependency for consumers (it replaced archiver, whose glob/minimatch chain carried advisories).
 */

import * as fs from 'node:fs';
import { pipeline } from 'node:stream/promises';
import JSZip from 'jszip';

/** A file on disk and the name it gets inside the archive. */
export interface ZipEntry {
  path: string;
  name: string;
}

/**
 * Writes the given files into a DEFLATE-compressed ZIP at `zipPath`.
 * Entries whose file no longer exists are skipped, matching the old archiver behaviour.
 * @returns The size of the written archive in bytes.
 */
export async function writeZip(entries: ZipEntry[], zipPath: string): Promise<number> {
  const zip = new JSZip();
  for (const entry of entries) {
    if (fs.existsSync(entry.path)) {
      zip.file(entry.name, await fs.promises.readFile(entry.path));
    }
  }

  await pipeline(
    zip.generateNodeStream({
      type: 'nodebuffer',
      streamFiles: true,
      compression: 'DEFLATE',
      compressionOptions: { level: 9 },
    }),
    fs.createWriteStream(zipPath),
  );

  return (await fs.promises.stat(zipPath)).size;
}
