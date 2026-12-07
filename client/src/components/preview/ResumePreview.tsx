import { useState } from 'react';
import {
  Globe,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';
import type { Resume, SectionKey } from '../../types/resume';

interface ResumePreviewProps {
  resume: Resume;
}

const FONT_CLASS = {
  sans: 'font-resume-sans',
  serif: 'font-resume-serif',
  mono: 'font-resume-mono',
};

const SIZE_CLASS = {
  small: 'text-[11px] leading-[1.42]',
  medium: 'text-[12px] leading-[1.48]',
  large: 'text-[13px] leading-[1.54]',
};

export function ResumePreview({ resume }: ResumePreviewProps) {
  const [zoom, setZoom] = useState(0.88);
  const { personalInfo, settings } = resume;
  const accent = settings.accentColor || '#2563eb';
  const template = settings.template || 'modern';
  const hiddenSet = new Set(settings.hiddenSections || []);

  const contactItems = [
    { icon: Mail, value: personalInfo.email },
    { icon: Phone, value: personalInfo.phone },
    { icon: MapPin, value: personalInfo.location },
    { icon: Globe, value: personalInfo.website },
    { icon: Linkedin, value: personalInfo.linkedin },
    { icon: Github, value: personalInfo.github },
  ].filter((item) => item.value.trim().length > 0);

  const renderSectionHeading = (title: string) => {
    if (template === 'modern') {
      return (
        <div className="mb-2 mt-4 border-b border-slate-200 pb-1">
          <h2
            className="text-[0.95em] font-bold uppercase tracking-wider"
            style={{ color: accent }}
          >
            {title}
          </h2>
        </div>
      );
    }
    if (template === 'classic') {
      return (
        <div className="mb-2 mt-4 border-b border-slate-800 pb-0.5">
          <h2 className="text-[1em] font-bold uppercase tracking-wide text-slate-900">
            {title}
          </h2>
        </div>
      );
    }
    return (
      <div className="mb-1.5 mt-4">
        <h2 className="text-[0.85em] font-semibold uppercase tracking-[0.14em] text-slate-500">
          {title}
        </h2>
      </div>
    );
  };

  const renderSection = (key: SectionKey) => {
    if (hiddenSet.has(key)) return null;

    switch (key) {
      case 'summary': {
        if (!resume.summary.trim()) return null;
        return (
          <section key={key}>
            {renderSectionHeading('Professional Summary')}
            <p className="text-slate-700 whitespace-pre-line">{resume.summary}</p>
          </section>
        );
      }

      case 'experience': {
        const valid = resume.experience.filter(
          (i) => i.role.trim() || i.company.trim()
        );
        if (valid.length === 0) return null;
        return (
          <section key={key}>
            {renderSectionHeading('Work Experience')}
            <div className="space-y-3">
              {valid.map((item) => {
                const dateText = [
                  item.startDate.trim(),
                  item.current ? 'Present' : item.endDate.trim(),
                ]
                  .filter(Boolean)
                  .join(' – ');
                const subText = [item.company.trim(), item.location.trim()]
                  .filter(Boolean)
                  .join(' • ');
                const bullets = item.bullets.map((b) => b.trim()).filter(Boolean);

                return (
                  <div key={item.id}>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-bold text-slate-900">
                        {item.role || 'Role'}
                      </h3>
                      {dateText && (
                        <span className="shrink-0 text-[0.88em] text-slate-500">
                          {dateText}
                        </span>
                      )}
                    </div>
                    {subText && (
                      <div className="text-[0.92em] italic text-slate-600">
                        {subText}
                      </div>
                    )}
                    {bullets.length > 0 && (
                      <ul className="mt-1 space-y-0.5 pl-4">
                        {bullets.map((b, idx) => (
                          <li key={idx} className="relative pl-2 text-slate-700">
                            <span
                              className="absolute left-[-10px] top-[0.1em] font-bold"
                              style={{
                                color: template === 'modern' ? accent : '#475569',
                              }}
                            >
                              •
                            </span>
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      }

      case 'projects': {
        const valid = resume.projects.filter((i) => i.name.trim());
        if (valid.length === 0) return null;
        return (
          <section key={key}>
            {renderSectionHeading('Projects')}
            <div className="space-y-3">
              {valid.map((item) => {
                const dateText = [item.startDate.trim(), item.endDate.trim()]
                  .filter(Boolean)
                  .join(' – ');
                const title = [item.name.trim(), item.role.trim()]
                  .filter(Boolean)
                  .join(' — ');
                const bullets = item.bullets.map((b) => b.trim()).filter(Boolean);

                return (
                  <div key={item.id}>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-bold text-slate-900">{title}</h3>
                      {dateText && (
                        <span className="shrink-0 text-[0.88em] text-slate-500">
                          {dateText}
                        </span>
                      )}
                    </div>
                    {(item.techStack.length > 0 || item.url.trim()) && (
                      <div className="text-[0.88em] italic text-slate-600 flex flex-wrap gap-x-2">
                        {item.techStack.length > 0 && (
                          <span>Tech: {item.techStack.join(', ')}</span>
                        )}
                        {item.url.trim() && (
                          <span className="not-italic text-slate-500">
                            | {item.url.trim()}
                          </span>
                        )}
                      </div>
                    )}
                    {bullets.length > 0 && (
                      <ul className="mt-1 space-y-0.5 pl-4">
                        {bullets.map((b, idx) => (
                          <li key={idx} className="relative pl-2 text-slate-700">
                            <span
                              className="absolute left-[-10px] top-[0.1em] font-bold"
                              style={{
                                color: template === 'modern' ? accent : '#475569',
                              }}
                            >
                              •
                            </span>
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      }

      case 'education': {
        const valid = resume.education.filter(
          (i) => i.degree.trim() || i.institution.trim()
        );
        if (valid.length === 0) return null;
        return (
          <section key={key}>
            {renderSectionHeading('Education')}
            <div className="space-y-2.5">
              {valid.map((item) => {
                const sub = [
                  item.institution.trim(),
                  item.location.trim(),
                  item.gpa.trim() ? `GPA: ${item.gpa.trim()}` : '',
                ]
                  .filter(Boolean)
                  .join(' • ');
                return (
                  <div key={item.id}>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-bold text-slate-900">
                        {item.degree || item.institution}
                      </h3>
                      {item.graduationDate.trim() && (
                        <span className="shrink-0 text-[0.88em] text-slate-500">
                          {item.graduationDate}
                        </span>
                      )}
                    </div>
                    {sub && <div className="text-[0.92em] text-slate-600">{sub}</div>}
                    {item.highlights.trim() && (
                      <p className="mt-0.5 text-[0.9em] text-slate-700">
                        {item.highlights}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      }

      case 'skills': {
        const valid = resume.skills.filter(
          (g) => g.category.trim() || g.items.length > 0
        );
        if (valid.length === 0) return null;
        return (
          <section key={key}>
            {renderSectionHeading('Technical Skills')}
            <div className="space-y-1">
              {valid.map((group) => (
                <div key={group.id} className="text-slate-700">
                  {group.category.trim() && (
                    <span className="font-semibold text-slate-900">
                      {group.category}:{' '}
                    </span>
                  )}
                  <span>{group.items.join(', ')}</span>
                </div>
              ))}
            </div>
          </section>
        );
      }

      case 'certifications': {
        const valid = resume.certifications.filter((c) => c.name.trim());
        if (valid.length === 0) return null;
        return (
          <section key={key}>
            {renderSectionHeading('Certifications & Awards')}
            <div className="space-y-1">
              {valid.map((cert) => (
                <div
                  key={cert.id}
                  className="flex items-baseline justify-between gap-4"
                >
                  <span className="text-slate-800">
                    <span className="font-medium">{cert.name}</span>
                    {cert.issuer.trim() && (
                      <span className="text-slate-600"> — {cert.issuer}</span>
                    )}
                  </span>
                  {cert.date.trim() && (
                    <span className="shrink-0 text-[0.88em] text-slate-500">
                      {cert.date}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>
        );
      }

      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-100/90 print-container">
      {/* Preview Toolbar */}
      <div className="no-print flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-500" />
          <span>Live Preview</span>
          <span className="hidden sm:inline text-slate-300">•</span>
          <span className="hidden sm:inline capitalize">{template} template</span>
        </div>

        <div className="flex items-center gap-1">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setZoom((z) => Math.max(0.55, +(z - 0.1).toFixed(2)))}
            title="Zoom out"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </Button>
          <button
            type="button"
            onClick={() => setZoom(0.88)}
            className="min-w-[48px] text-center text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            title="Reset zoom"
          >
            {Math.round(zoom * 100)}%
          </button>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setZoom((z) => Math.min(1.25, +(z + 0.1).toFixed(2)))}
            title="Zoom in"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* Scrollable Sheet Canvas */}
      <div className="flex-1 overflow-auto p-4 sm:p-6 flex justify-center items-start print-container">
        <div
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'top center',
          }}
          className="transition-transform duration-150"
        >
          <article
            className={cn(
              'resume-sheet w-[816px] min-h-[1056px] bg-white px-12 py-10 shadow-md border border-slate-200/80 text-slate-900',
              FONT_CLASS[settings.fontFamily || 'sans'],
              SIZE_CLASS[settings.fontSize || 'medium']
            )}
          >
            {/* Header */}
            {template === 'modern' && (
              <header
                className="pb-3 border-b-2"
                style={{ borderColor: accent }}
              >
                <div
                  className="border-l-4 pl-3.5"
                  style={{ borderColor: accent }}
                >
                  <h1 className="text-[1.95em] font-bold tracking-tight text-slate-900 leading-tight">
                    {personalInfo.fullName || 'Your Name'}
                  </h1>
                  {personalInfo.jobTitle && (
                    <p
                      className="text-[1.08em] font-medium mt-0.5"
                      style={{ color: accent }}
                    >
                      {personalInfo.jobTitle}
                    </p>
                  )}
                </div>

                {contactItems.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.86em] text-slate-600">
                    {contactItems.map((item, idx) => {
                      const Icon = item.icon;
                      return (
                        <span key={idx} className="inline-flex items-center gap-1">
                          <Icon className="h-3 w-3 shrink-0 text-slate-400" />
                          <span>{item.value}</span>
                        </span>
                      );
                    })}
                  </div>
                )}
              </header>
            )}

            {template === 'classic' && (
              <header className="pb-3 border-b border-slate-900 text-center">
                <h1 className="text-[2em] font-bold tracking-tight text-slate-900 leading-tight">
                  {personalInfo.fullName || 'Your Name'}
                </h1>
                {personalInfo.jobTitle && (
                  <p className="text-[1.05em] italic text-slate-700 mt-0.5">
                    {personalInfo.jobTitle}
                  </p>
                )}
                {contactItems.length > 0 && (
                  <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[0.86em] text-slate-600">
                    {contactItems.map((item, idx) => (
                      <span key={idx}>
                        {idx > 0 && <span className="mr-2.5 text-slate-300">|</span>}
                        {item.value}
                      </span>
                    ))}
                  </div>
                )}
              </header>
            )}

            {template === 'minimal' && (
              <header className="pb-2">
                <h1 className="text-[1.85em] font-bold tracking-tight text-slate-900 leading-tight">
                  {personalInfo.fullName || 'Your Name'}
                </h1>
                {personalInfo.jobTitle && (
                  <p className="text-[1em] text-slate-500 mt-0.5">
                    {personalInfo.jobTitle}
                  </p>
                )}
                {contactItems.length > 0 && (
                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.84em] text-slate-500">
                    {contactItems.map((item, idx) => (
                      <span key={idx}>
                        {idx > 0 && <span className="mr-2 text-slate-300">/</span>}
                        {item.value}
                      </span>
                    ))}
                  </div>
                )}
              </header>
            )}

            {/* Dynamic Ordered Sections */}
            <div>
              {settings.sectionOrder.map((sectionKey) => renderSection(sectionKey))}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
