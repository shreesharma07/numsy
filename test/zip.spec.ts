/**
 * ZIP helper tests (writeZip replaced archiver for output bundles)
 */

import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import JSZip from 'jszip';
import { writeZip } from '../src/common/functions/zip.functions';

describe('writeZip', () => {
  let dir: string;

  beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'numsy-zip-'));
  });

  afterEach(() => {
    fs.rmSync(dir, { recursive: true, force: true });
  });

  it('writes every file under its archive name and round-trips the content', async () => {
    const csv = path.join(dir, 'valid.csv');
    const txt = path.join(dir, 'analytics.txt');
    fs.writeFileSync(csv, 'name,phone\nAsha,9876501234\n');
    fs.writeFileSync(txt, 'Total: 1\n'.repeat(200));
    const zipPath = path.join(dir, 'bundle.zip');

    const bytes = await writeZip(
      [
        { path: csv, name: 'out_valid.csv' },
        { path: txt, name: 'out_analytics.txt' },
      ],
      zipPath,
    );

    expect(bytes).toBe(fs.statSync(zipPath).size);
    const zip = await JSZip.loadAsync(fs.readFileSync(zipPath));
    expect(Object.keys(zip.files).sort()).toEqual(['out_analytics.txt', 'out_valid.csv']);
    expect(await zip.file('out_valid.csv')?.async('string')).toBe('name,phone\nAsha,9876501234\n');
    expect(await zip.file('out_analytics.txt')?.async('string')).toBe('Total: 1\n'.repeat(200));
  });

  it('compresses with DEFLATE', async () => {
    const big = path.join(dir, 'big.csv');
    fs.writeFileSync(big, '9876501234\n'.repeat(5000));
    const zipPath = path.join(dir, 'big.zip');

    const bytes = await writeZip([{ path: big, name: 'big.csv' }], zipPath);

    expect(bytes).toBeLessThan(fs.statSync(big).size / 10);
  });

  it('skips entries whose file does not exist', async () => {
    const real = path.join(dir, 'real.csv');
    fs.writeFileSync(real, 'x');
    const zipPath = path.join(dir, 'partial.zip');

    await writeZip(
      [
        { path: real, name: 'real.csv' },
        { path: path.join(dir, 'missing.csv'), name: 'missing.csv' },
      ],
      zipPath,
    );

    const zip = await JSZip.loadAsync(fs.readFileSync(zipPath));
    expect(Object.keys(zip.files)).toEqual(['real.csv']);
  });

  it('rejects when the destination cannot be written', async () => {
    await expect(writeZip([], path.join(dir, 'no-such-dir', 'out.zip'))).rejects.toThrow();
  });
});
