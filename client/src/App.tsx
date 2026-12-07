import { useState } from 'react';
import { AlertCircle, CheckCircle2, Eye, Loader2, PenLine, RefreshCw } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ResumeEditor } from './components/editor/ResumeEditor';
import { ResumePreview } from './components/preview/ResumePreview';
import { Button } from './components/ui/button';
import { useResumes } from './hooks/useResumes';
import { cn } from './lib/utils';

export function App() {
  const {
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
  } = useResumes();

  const [mobilePane, setMobilePane] = useState<'editor' | 'preview'>('editor');

  return (
    <div className="flex flex-col h-screen bg-slate-50 text-slate-900">
      <Navbar
        resumes={resumes}
        activeResume={activeResume}
        saveStatus={saveStatus}
        saveError={saveError}
        isExportingPdf={isExportingPdf}
        onSelectResume={selectResume}
        onCreateResume={createResume}
        onDuplicate={duplicateActive}
        onDelete={deleteResume}
        onSaveNow={saveNow}
        onExportPdf={exportPdf}
        onExportJson={exportJson}
        onImportJson={importJson}
      />

      {/* Mobile View Switcher */}
      <div className="no-print flex lg:hidden border-b border-slate-200 bg-white px-4 py-2 gap-2">
        <button
          type="button"
          onClick={() => setMobilePane('editor')}
          className={cn(
            'flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-colors cursor-pointer',
            mobilePane === 'editor'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-100 text-slate-600'
          )}
        >
          <PenLine className="h-3.5 w-3.5" /> Editor
        </button>
        <button
          type="button"
          onClick={() => setMobilePane('preview')}
          className={cn(
            'flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-semibold transition-colors cursor-pointer',
            mobilePane === 'preview'
              ? 'bg-blue-600 text-white'
              : 'bg-slate-100 text-slate-600'
          )}
        >
          <Eye className="h-3.5 w-3.5" /> Live Preview
        </button>
      </div>

      {/* Main Split Workspace */}
      {isLoading ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-3 text-slate-500">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <p className="text-sm font-medium">Loading your resumes...</p>
        </div>
      ) : loadError || !activeResume ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <AlertCircle className="h-9 w-9 text-red-500" />
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-slate-900">
              Unable to connect to Resume API
            </h2>
            <p className="text-sm text-slate-500 max-w-md">
              {loadError || 'Make sure the Node.js backend server is running on port 4000.'}
            </p>
          </div>
          <Button variant="primary" onClick={fetchAll}>
            <RefreshCw className="h-4 w-4" /> Retry Connection
          </Button>
        </div>
      ) : (
        <main className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 print-container">
          <section
            className={cn(
              'no-print lg:col-span-5 xl:col-span-5 border-r border-slate-200 bg-white min-h-0 flex flex-col',
              mobilePane === 'editor' ? 'flex' : 'hidden lg:flex'
            )}
          >
            <ResumeEditor
              resume={activeResume}
              onChange={updateActiveResume}
            />
          </section>

          <section
            className={cn(
              'lg:col-span-7 xl:col-span-7 min-h-0 flex flex-col print-container',
              mobilePane === 'preview' ? 'flex' : 'hidden lg:flex'
            )}
          >
            <ResumePreview resume={activeResume} />
          </section>
        </main>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          className={cn(
            'no-print fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium shadow-lg transition-all',
            toast.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-red-200 bg-red-50 text-red-800'
          )}
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          ) : (
            <AlertCircle className="h-4 w-4 text-red-600" />
          )}
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}

export default App;
