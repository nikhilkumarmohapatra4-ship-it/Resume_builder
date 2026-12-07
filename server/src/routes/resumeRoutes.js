import express from 'express';
import {
  createResumeRequestSchema,
  resumePayloadSchema,
} from '../validation/resumeSchema.js';
import { generateResumePdfBuffer } from '../services/pdfService.js';

function toSafeFilename(name) {
  const cleaned = String(name || 'resume')
    .trim()
    .replace(/[^a-zA-Z0-9-_ ]+/g, '')
    .replace(/\s+/g, '_');
  return `${cleaned || 'resume'}.pdf`;
}

export function createResumeRouter(store) {
  const router = express.Router();

  router.get('/resumes', async (_req, res, next) => {
    try {
      const resumes = await store.list();
      res.json({ resumes });
    } catch (err) {
      next(err);
    }
  });

  router.get('/resumes/:id', async (req, res, next) => {
    try {
      const resume = await store.getById(req.params.id);
      if (!resume) {
        return res.status(404).json({ error: 'Resume not found' });
      }
      res.json({ resume });
    } catch (err) {
      next(err);
    }
  });

  router.post('/resumes', async (req, res, next) => {
    try {
      const parsed = createResumeRequestSchema.safeParse(req.body || {});
      if (!parsed.success) {
        return res.status(400).json({
          error: 'Invalid resume creation payload',
          details: parsed.error.flatten(),
        });
      }
      const resume = await store.create(parsed.data);
      res.status(201).json({ resume });
    } catch (err) {
      next(err);
    }
  });

  router.put('/resumes/:id', async (req, res, next) => {
    try {
      const parsed = resumePayloadSchema.safeParse(req.body || {});
      if (!parsed.success) {
        return res.status(400).json({
          error: 'Invalid resume data',
          details: parsed.error.flatten(),
        });
      }
      const updated = await store.update(req.params.id, parsed.data);
      if (!updated) {
        return res.status(404).json({ error: 'Resume not found' });
      }
      res.json({ resume: updated });
    } catch (err) {
      next(err);
    }
  });

  router.post('/resumes/:id/duplicate', async (req, res, next) => {
    try {
      const copy = await store.duplicate(req.params.id);
      if (!copy) {
        return res.status(404).json({ error: 'Resume not found' });
      }
      res.status(201).json({ resume: copy });
    } catch (err) {
      next(err);
    }
  });

  router.delete('/resumes/:id', async (req, res, next) => {
    try {
      const deleted = await store.remove(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: 'Resume not found' });
      }
      res.json({ deleted: true, id: req.params.id });
    } catch (err) {
      next(err);
    }
  });

  router.post('/resumes/:id/pdf', async (req, res, next) => {
    try {
      const resume = await store.getById(req.params.id);
      if (!resume) {
        return res.status(404).json({ error: 'Resume not found' });
      }
      const pdfBuffer = await generateResumePdfBuffer(resume);
      const filename = toSafeFilename(
        resume.personalInfo?.fullName || resume.title
      );
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.setHeader('Content-Length', pdfBuffer.length);
      res.send(pdfBuffer);
    } catch (err) {
      next(err);
    }
  });

  router.post('/export/pdf', async (req, res, next) => {
    try {
      const parsed = resumePayloadSchema.safeParse(req.body || {});
      if (!parsed.success) {
        return res.status(400).json({
          error: 'Invalid resume payload for PDF export',
          details: parsed.error.flatten(),
        });
      }
      const pdfBuffer = await generateResumePdfBuffer(parsed.data);
      const filename = toSafeFilename(
        parsed.data.personalInfo?.fullName || parsed.data.title
      );
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.setHeader('Content-Length', pdfBuffer.length);
      res.send(pdfBuffer);
    } catch (err) {
      next(err);
    }
  });

  return router;
}
