import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createApp } from '../src/app.js';
import { ResumeStore } from '../src/store/resumeStore.js';

async function startTestServer() {
  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'resume-builder-test-'));
  const dataFile = path.join(tempDir, 'resumes.json');
  const store = new ResumeStore(dataFile);
  await store.ensureInitialized();
  const app = createApp({ store });

  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  return {
    baseUrl,
    cleanup: async () => {
      await new Promise((resolve) => server.close(resolve));
      await fs.rm(tempDir, { recursive: true, force: true });
    },
  };
}

test('Resume API full CRUD and PDF generation', async () => {
  const ctx = await startTestServer();
  try {
    // 1. Health check
    const healthRes = await fetch(`${ctx.baseUrl}/api/health`);
    assert.equal(healthRes.status, 200);
    const healthJson = await healthRes.json();
    assert.equal(healthJson.status, 'ok');

    // 2. Initial list has 1 seeded sample resume
    const listRes = await fetch(`${ctx.baseUrl}/api/resumes`);
    assert.equal(listRes.status, 200);
    const listJson = await listRes.json();
    assert.equal(listJson.resumes.length, 1);

    // 3. Create blank resume
    const createRes = await fetch(`${ctx.baseUrl}/api/resumes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'blank', title: 'Backend Engineer CV' }),
    });
    assert.equal(createRes.status, 201);
    const { resume: created } = await createRes.json();
    assert.equal(created.title, 'Backend Engineer CV');
    assert.ok(created.id);

    // 4. Update resume
    const updatedPayload = {
      ...created,
      personalInfo: {
        ...created.personalInfo,
        fullName: 'Maya Lin',
        jobTitle: 'Backend Engineer',
        email: 'maya@example.com',
      },
      summary: 'Distributed systems engineer specializing in Node.js.',
    };
    const putRes = await fetch(`${ctx.baseUrl}/api/resumes/${created.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedPayload),
    });
    assert.equal(putRes.status, 200);
    const { resume: updated } = await putRes.json();
    assert.equal(updated.personalInfo.fullName, 'Maya Lin');

    // 5. Duplicate resume
    const dupRes = await fetch(`${ctx.baseUrl}/api/resumes/${created.id}/duplicate`, {
      method: 'POST',
    });
    assert.equal(dupRes.status, 201);
    const { resume: dup } = await dupRes.json();
    assert.equal(dup.title, 'Backend Engineer CV (Copy)');
    assert.notEqual(dup.id, created.id);

    // 6. Export PDF from stored resume
    const pdfRes = await fetch(`${ctx.baseUrl}/api/resumes/${created.id}/pdf`, {
      method: 'POST',
    });
    assert.equal(pdfRes.status, 200);
    assert.equal(pdfRes.headers.get('content-type'), 'application/pdf');
    const pdfBuf = Buffer.from(await pdfRes.arrayBuffer());
    assert.ok(pdfBuf.length > 500, 'PDF buffer should not be empty');
    assert.equal(pdfBuf.subarray(0, 5).toString('utf-8'), '%PDF-');

    // 7. Export PDF directly from live unsaved payload
    const livePdfRes = await fetch(`${ctx.baseUrl}/api/export/pdf`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...updated,
        settings: { ...updated.settings, template: 'classic', accentColor: '#0f766e' },
      }),
    });
    assert.equal(livePdfRes.status, 200);
    const liveBuf = Buffer.from(await livePdfRes.arrayBuffer());
    assert.equal(liveBuf.subarray(0, 5).toString('utf-8'), '%PDF-');

    // 8. Validation rejection on invalid accentColor
    const badRes = await fetch(`${ctx.baseUrl}/api/export/pdf`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...updated,
        settings: { ...updated.settings, accentColor: 'not-a-hex' },
      }),
    });
    assert.equal(badRes.status, 400);

    // 9. Delete duplicate
    const delRes = await fetch(`${ctx.baseUrl}/api/resumes/${dup.id}`, {
      method: 'DELETE',
    });
    assert.equal(delRes.status, 200);
    const getDeleted = await fetch(`${ctx.baseUrl}/api/resumes/${dup.id}`);
    assert.equal(getDeleted.status, 404);
  } finally {
    await ctx.cleanup();
  }
});
