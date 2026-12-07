import { useCallback, useEffect, useRef, useState } from 'react';
import { resumeApi } from '../lib/api';
import type { Resume } from '../types/resume';

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

export function useResumes() {
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const debounceTimerRef = useRef<number | null>(null);
  const latestResumeRef = useRef<Resume | null>(null);

  const showToast = useCallback((type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 3200);
  }, []);

  const fetchAll = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const list = await resumeApi.list();
      if (list.length === 0) {
        const created = await resumeApi.create({ mode: 'sample' });
        setResumes([created]);
        setActiveId(created.id);
      } else {
        setResumes(list);
        setActiveId((prev) =>
          prev && list.some((r) => r.id === prev) ? prev : list[0].id
        );
      }
      setSaveStatus('saved');
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Failed to load resumes');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
    return () => {
      if (debounceTimerRef.current) {
        window.clearTimeout(debounceTimerRef.current);
      }
    };
  }, [fetchAll]);

  const activeResume = resumes.find((r) => r.id === activeId) || resumes[0] || null;
  latestResumeRef.current = activeResume;

  const persistResume = useCallback(async (resumeToSave: Resume) => {
    setSaveStatus('saving');
    setSaveError(null);
    try {
      const saved = await resumeApi.update(resumeToSave.id, resumeToSave);
      setResumes((prev) =>
        prev.map((item) =>
          item.id === saved.id
            ? { ...item, updatedAt: saved.updatedAt }
            : item
        )
      );
      setSaveStatus('saved');
    } catch (err) {
      setSaveStatus('error');
      setSaveError(err instanceof Error ? err.message : 'Failed to save');
    }
  }, []);

  const updateActiveResume = useCallback(
    (updater: (prev: Resume) => Resume) => {
      if (!activeResume) return;
      const next = {
        ...updater(activeResume),
        updatedAt: new Date().toISOString(),
      };

      setResumes((prev) => prev.map((r) => (r.id === next.id ? next : r)));
      latestResumeRef.current = next;
      setSaveStatus('saving');

      if (debounceTimerRef.current) {
        window.clearTimeout(debounceTimerRef.current);
      }
      debounceTimerRef.current = window.setTimeout(() => {
        if (latestResumeRef.current && latestResumeRef.current.id === next.id) {
          persistResume(latestResumeRef.current);
        }
      }, 550);
    },
    [activeResume, persistResume]
  );

  const saveNow = useCallback(async () => {
    if (!latestResumeRef.current) return;
    if (debounceTimerRef.current) {
      window.clearTimeout(debounceTimerRef.current);
    }
    await persistResume(latestResumeRef.current);
    showToast('success', 'Resume saved to server');
  }, [persistResume, showToast]);

  const selectResume = useCallback(
    async (id: string) => {
      if (debounceTimerRef.current && latestResumeRef.current) {
        window.clearTimeout(debounceTimerRef.current);
        await persistResume(latestResumeRef.current);
      }
      setActiveId(id);
    },
    [persistResume]
  );

  const createResume = useCallback(
    async (mode: 'sample' | 'blank' | 'import', title?: string, imported?: Partial<Resume>) => {
      try {
        const created = await resumeApi.create({ mode, title, resume: imported });
        setResumes((prev) => [created, ...prev]);
        setActiveId(created.id);
        setSaveStatus('saved');
        showToast('success', `Created "${created.title}"`);
        return created;
      } catch (err) {
        showToast('error', err instanceof Error ? err.message : 'Failed to create resume');
        return null;
      }
    },
    [showToast]
  );

  const duplicateActive = useCallback(async () => {
    if (!activeResume) return;
    try {
      await persistResume(activeResume);
      const copy = await resumeApi.duplicate(activeResume.id);
      setResumes((prev) => [copy, ...prev]);
      setActiveId(copy.id);
      showToast('success', `Duplicated as "${copy.title}"`);
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to duplicate resume');
    }
  }, [activeResume, persistResume, showToast]);

  const deleteResume = useCallback(
    async (id: string) => {
      if (resumes.length <= 1) {
        showToast('error', 'At least one resume must remain');
        return;
      }
      try {
        await resumeApi.remove(id);
        const remaining = resumes.filter((r) => r.id !== id);
        setResumes(remaining);
        if (activeId === id) {
          setActiveId(remaining[0]?.id || null);
        }
        showToast('success', 'Resume deleted');
      } catch (err) {
        showToast('error', err instanceof Error ? err.message : 'Failed to delete resume');
      }
    },
    [activeId, resumes, showToast]
  );

  const exportPdf = useCallback(async () => {
    if (!activeResume) return;
    setIsExportingPdf(true);
    try {
      await resumeApi.downloadPdf(activeResume);
      showToast('success', 'PDF downloaded successfully');
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'PDF export failed');
    } finally {
      setIsExportingPdf(false);
    }
  }, [activeResume, showToast]);

  const exportJson = useCallback(() => {
    if (!activeResume) return;
    const dataStr = JSON.stringify(activeResume, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(activeResume.title || 'resume').replace(/\s+/g, '_')}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('success', 'JSON backup exported');
  }, [activeResume, showToast]);

  const importJson = useCallback(
    async (file: File) => {
      try {
        const text = await file.text();
        const parsed = JSON.parse(text) as Partial<Resume>;
        await createResume('import', parsed.title || file.name.replace(/\.json$/i, ''), parsed);
      } catch {
        showToast('error', 'Invalid resume JSON file');
      }
    },
    [createResume, showToast]
  );

  return {
    resumes,
    activeResume,
    isLoading,
    loadError,
    saveStatus,
    saveError,
    isExportingPdf,
    toast,
    fetchAll,
    selectResume,
    updateActiveResume,
    saveNow,
    createResume,
    duplicateActive,
    deleteResume,
    exportPdf,
    exportJson,
    importJson,
  };
}
