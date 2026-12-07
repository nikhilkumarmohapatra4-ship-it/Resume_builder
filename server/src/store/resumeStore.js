import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { createBlankResume, createSampleResume } from '../data/defaultResume.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_DATA_PATH = path.resolve(__dirname, '../../data/resumes.json');

export class ResumeStore {
  constructor(filePath = process.env.RESUME_DATA_FILE || DEFAULT_DATA_PATH) {
    this.filePath = filePath;
    this.writeQueue = Promise.resolve();
    this.initialized = false;
  }

  async ensureInitialized() {
    if (this.initialized) return;
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });
    try {
      await fs.access(this.filePath);
    } catch {
      const seed = [createSampleResume()];
      await this.#writeAllRaw(seed);
    }
    this.initialized = true;
  }

  async #readAllRaw() {
    await this.ensureInitialized();
    const raw = await fs.readFile(this.filePath, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  }

  async #writeAllRaw(resumes) {
    await fs.mkdir(path.dirname(this.filePath), { recursive: true });
    const tmpPath = `${this.filePath}.${process.pid}.${Date.now()}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(resumes, null, 2), 'utf-8');
    await fs.rename(tmpPath, this.filePath);
  }

  #enqueue(task) {
    const next = this.writeQueue.then(task, task);
    this.writeQueue = next.catch(() => {});
    return next;
  }

  async list() {
    const resumes = await this.#readAllRaw();
    return [...resumes].sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  }

  async getById(id) {
    const resumes = await this.#readAllRaw();
    return resumes.find((item) => item.id === id) || null;
  }

  async create({ mode = 'sample', title, resume } = {}) {
    return this.#enqueue(async () => {
      const resumes = await this.#readAllRaw();
      const now = new Date().toISOString();
      let created;

      if (mode === 'blank') {
        created = createBlankResume(title || 'Untitled Resume');
      } else if (mode === 'import' && resume) {
        const base = createBlankResume(title || resume.title || 'Imported Resume');
        created = {
          ...base,
          ...resume,
          id: crypto.randomUUID(),
          title: title || resume.title || base.title,
          personalInfo: { ...base.personalInfo, ...(resume.personalInfo || {}) },
          settings: { ...base.settings, ...(resume.settings || {}) },
          createdAt: now,
          updatedAt: now,
        };
      } else {
        created = createSampleResume({
          id: crypto.randomUUID(),
          title: title || 'Full-Stack Developer Resume',
          createdAt: now,
          updatedAt: now,
        });
      }

      resumes.unshift(created);
      await this.#writeAllRaw(resumes);
      return created;
    });
  }

  async update(id, payload) {
    return this.#enqueue(async () => {
      const resumes = await this.#readAllRaw();
      const index = resumes.findIndex((item) => item.id === id);
      if (index === -1) return null;

      const existing = resumes[index];
      const updated = {
        ...existing,
        ...payload,
        id: existing.id,
        createdAt: existing.createdAt,
        updatedAt: new Date().toISOString(),
      };
      resumes[index] = updated;
      await this.#writeAllRaw(resumes);
      return updated;
    });
  }

  async duplicate(id) {
    return this.#enqueue(async () => {
      const resumes = await this.#readAllRaw();
      const existing = resumes.find((item) => item.id === id);
      if (!existing) return null;

      const now = new Date().toISOString();
      const copy = {
        ...structuredClone(existing),
        id: crypto.randomUUID(),
        title: `${existing.title} (Copy)`,
        createdAt: now,
        updatedAt: now,
      };
      resumes.unshift(copy);
      await this.#writeAllRaw(resumes);
      return copy;
    });
  }

  async remove(id) {
    return this.#enqueue(async () => {
      const resumes = await this.#readAllRaw();
      const next = resumes.filter((item) => item.id !== id);
      if (next.length === resumes.length) return false;
      await this.#writeAllRaw(next);
      return true;
    });
  }
}

export const defaultResumeStore = new ResumeStore();
