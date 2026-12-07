import { useRef, useState } from 'react';
import {
  CheckCircle2,
  CloudOff,
  Copy,
  Download,
  FilePlus2,
  FileText,
  Loader2,
  Printer,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import type { SaveStatus } from '../hooks/useResumes';
import type { Resume } from '../types/resume';
import { formatRelativeTime } from '../lib/utils';

interface NavbarProps {
  resumes: Resume[];
  activeResume: Resume | null;
  saveStatus: SaveStatus;
  saveError: string | null;
  isExportingPdf: boolean;
  onSelectResume: (id: string) => void;
  onCreateResume: (mode: 'sample' | 'blank', title?: string) => Promise<unknown>;
  onDuplicate: () => void;
  onDelete: (id: string) => void;
  onSaveNow: () => void;
  onExportPdf: () => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
}

export function Navbar({
  resumes,
  activeResume,
  saveStatus,
  saveError,
  isExportingPdf,
  onSelectResume,
  onCreateResume,
  onDuplicate,
  onDelete,
  onSaveNow,
  onExportPdf,
  onExportJson,
  onImportJson,
}: NavbarProps) {
  const [newOpen, setNewOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newMode, setNewMode] = useState<'sample' | 'blank'>('sample');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleCreate = async () => {
    await onCreateResume(newMode, newTitle.trim() || undefined);
    setNewTitle('');
    setNewOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5">
        {/* Brand + Resume Switcher */}
        <div className="flex flex-wrap items-center gap-3 min-w-0">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-xs">
              <FileText className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <span className="text-sm font-bold text-slate-900">ResumeForge</span>
              <span className="hidden md:block text-[11px] text-slate-500">
                Real-Time Builder & PDF Export
              </span>
            </div>
          </div>

          {activeResume && (
            <div className="flex items-center gap-1.5">
              <Select
                value={activeResume.id}
                onValueChange={onSelectResume}
              >
                <SelectTrigger className="w-[180px] sm:w-[220px] h-8 text-xs">
                  <SelectValue placeholder="Select resume" />
                </SelectTrigger>
                <SelectContent>
                  {resumes.map((r) => (
                    <SelectItem key={r.id} value={r.id}>
                      {r.title || 'Untitled Resume'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Dialog open={newOpen} onOpenChange={setNewOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" variant="outline" title="Create new resume">
                    <FilePlus2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">New</span>
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Resume</DialogTitle>
                    <DialogDescription>
                      Start with a pre-filled sample template or a clean blank slate.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="newResumeTitle">Resume Title</Label>
                      <Input
                        id="newResumeTitle"
                        placeholder="e.g. Frontend Developer 2025"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setNewMode('sample')}
                        className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                          newMode === 'sample'
                            ? 'border-blue-600 bg-blue-50/60 ring-2 ring-blue-500/20'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="text-sm font-semibold text-slate-900">
                          Sample Template
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          Pre-filled sections ready to customize
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => setNewMode('blank')}
                        className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                          newMode === 'blank'
                            ? 'border-blue-600 bg-blue-50/60 ring-2 ring-blue-500/20'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="text-sm font-semibold text-slate-900">
                          Blank Resume
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          Empty layout starting from scratch
                        </div>
                      </button>
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                      <Button variant="ghost" onClick={() => setNewOpen(false)}>
                        Cancel
                      </Button>
                      <Button variant="primary" onClick={handleCreate}>
                        Create Resume
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              <Button
                size="icon"
                variant="ghost"
                onClick={onDuplicate}
                title="Duplicate current resume"
              >
                <Copy className="h-3.5 w-3.5" />
              </Button>

              <Button
                size="icon"
                variant="ghost"
                disabled={resumes.length <= 1}
                onClick={() => onDelete(activeResume.id)}
                className="text-slate-500 hover:text-red-600 hover:bg-red-50"
                title="Delete current resume"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          )}
        </div>

        {/* Save status & Export actions */}
        <div className="flex flex-wrap items-center gap-2">
          {activeResume && (
            <div className="hidden lg:flex items-center gap-1.5 text-xs text-slate-500 mr-1">
              {saveStatus === 'saving' && (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-600" />
                  <span>Saving...</span>
                </>
              )}
              {saveStatus === 'saved' && (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Saved {formatRelativeTime(activeResume.updatedAt)}</span>
                </>
              )}
              {saveStatus === 'error' && (
                <>
                  <CloudOff className="h-3.5 w-3.5 text-red-600" />
                  <span className="text-red-600" title={saveError || undefined}>
                    Sync error
                  </span>
                </>
              )}
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onImportJson(file);
              e.target.value = '';
            }}
          />

          <Button
            size="sm"
            variant="ghost"
            onClick={() => fileInputRef.current?.click()}
            title="Import JSON"
            className="hidden sm:inline-flex"
          >
            <Upload className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">Import</span>
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={onExportJson}
            disabled={!activeResume}
            title="Export JSON backup"
            className="hidden sm:inline-flex"
          >
            <Save className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">JSON</span>
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={onSaveNow}
            disabled={!activeResume || saveStatus === 'saving'}
          >
            <Save className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Save</span>
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => window.print()}
            disabled={!activeResume}
            title="Print / Browser PDF"
            className="hidden sm:inline-flex"
          >
            <Printer className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Print</span>
          </Button>

          <Button
            size="sm"
            variant="primary"
            onClick={onExportPdf}
            disabled={!activeResume || isExportingPdf}
          >
            {isExportingPdf ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            <span>{isExportingPdf ? 'Generating...' : 'Download PDF'}</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
