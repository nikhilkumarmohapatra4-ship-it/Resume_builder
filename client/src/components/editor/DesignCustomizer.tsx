import { ArrowDown, ArrowUp, Check, Eye, EyeOff } from 'lucide-react';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { cn } from '../../lib/utils';
import {
  SECTION_METADATA,
  type FontFamilyId,
  type FontSizeId,
  type ResumeSettings,
  type SectionKey,
  type TemplateId,
} from '../../types/resume';

interface DesignCustomizerProps {
  settings: ResumeSettings;
  onChange: (next: ResumeSettings) => void;
}

const TEMPLATES: Array<{
  id: TemplateId;
  name: string;
  tagline: string;
}> = [
  { id: 'modern', name: 'Modern', tagline: 'Accent bar & crisp dividers' },
  { id: 'classic', name: 'Classic', tagline: 'Centered header & traditional rules' },
  { id: 'minimal', name: 'Minimal', tagline: 'Clean whitespace & subtle labels' },
];

const ACCENT_PRESETS = [
  { label: 'Royal Blue', hex: '#2563eb' },
  { label: 'Teal', hex: '#0f766e' },
  { label: 'Indigo', hex: '#4f46e5' },
  { label: 'Emerald', hex: '#059669' },
  { label: 'Rose', hex: '#e11d48' },
  { label: 'Slate', hex: '#334155' },
];

export function DesignCustomizer({ settings, onChange }: DesignCustomizerProps) {
  const update = (patch: Partial<ResumeSettings>) => {
    onChange({ ...settings, ...patch });
  };

  const moveSection = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= settings.sectionOrder.length) return;
    const nextOrder = [...settings.sectionOrder];
    [nextOrder[index], nextOrder[target]] = [nextOrder[target], nextOrder[index]];
    update({ sectionOrder: nextOrder });
  };

  const toggleSectionVisibility = (key: SectionKey) => {
    const hidden = new Set(settings.hiddenSections);
    if (hidden.has(key)) {
      hidden.delete(key);
    } else {
      hidden.add(key);
    }
    update({ hiddenSections: Array.from(hidden) });
  };

  return (
    <div className="space-y-6">
      {/* Template Picker */}
      <div className="space-y-2.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Resume Template
        </Label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {TEMPLATES.map((tpl) => {
            const active = settings.template === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => update({ template: tpl.id })}
                className={cn(
                  'relative flex flex-col items-start rounded-xl border p-3 text-left transition-all cursor-pointer',
                  active
                    ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-500/20'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                )}
              >
                {active && (
                  <span className="absolute right-2.5 top-2.5 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-white">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                )}
                <div className="mb-2 h-10 w-full rounded-md border border-slate-200 bg-white p-1.5 flex flex-col justify-between">
                  {tpl.id === 'modern' && (
                    <>
                      <div className="flex items-center gap-1">
                        <span
                          className="h-3 w-1 rounded-full"
                          style={{ backgroundColor: settings.accentColor }}
                        />
                        <span className="h-1.5 w-10 rounded bg-slate-800" />
                      </div>
                      <span
                        className="h-0.5 w-full"
                        style={{ backgroundColor: settings.accentColor }}
                      />
                      <div className="space-y-0.5">
                        <span className="block h-1 w-3/4 rounded bg-slate-200" />
                        <span className="block h-1 w-1/2 rounded bg-slate-200" />
                      </div>
                    </>
                  )}
                  {tpl.id === 'classic' && (
                    <>
                      <div className="flex flex-col items-center gap-0.5">
                        <span className="h-1.5 w-12 rounded bg-slate-800" />
                        <span className="h-0.5 w-full bg-slate-700" />
                      </div>
                      <div className="space-y-0.5">
                        <span className="block h-1 w-full rounded bg-slate-200" />
                        <span className="block h-1 w-2/3 rounded bg-slate-200" />
                      </div>
                    </>
                  )}
                  {tpl.id === 'minimal' && (
                    <>
                      <div className="space-y-0.5">
                        <span className="block h-1.5 w-10 rounded bg-slate-800" />
                        <span className="block h-1 w-14 rounded bg-slate-300" />
                      </div>
                      <div className="space-y-0.5 pt-1">
                        <span className="block h-1 w-full rounded bg-slate-200" />
                        <span className="block h-1 w-4/5 rounded bg-slate-200" />
                      </div>
                    </>
                  )}
                </div>
                <span className="text-sm font-semibold text-slate-900">{tpl.name}</span>
                <span className="text-[11px] text-slate-500 leading-tight mt-0.5">
                  {tpl.tagline}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accent Color */}
      <div className="space-y-2.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Accent Color
        </Label>
        <div className="flex flex-wrap items-center gap-2.5">
          {ACCENT_PRESETS.map((preset) => {
            const active =
              settings.accentColor.toLowerCase() === preset.hex.toLowerCase();
            return (
              <button
                key={preset.hex}
                type="button"
                title={preset.label}
                onClick={() => update({ accentColor: preset.hex })}
                className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-full border-2 transition-transform cursor-pointer',
                  active
                    ? 'scale-110 border-slate-900 ring-2 ring-slate-900/15'
                    : 'border-white shadow-xs hover:scale-105'
                )}
                style={{ backgroundColor: preset.hex }}
              >
                {active && <Check className="h-4 w-4 text-white" />}
              </button>
            );
          })}

          <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-600 cursor-pointer hover:bg-slate-50">
            <input
              type="color"
              value={settings.accentColor}
              onChange={(e) => update({ accentColor: e.target.value })}
              className="h-5 w-5 cursor-pointer border-0 bg-transparent p-0"
            />
            <span className="font-mono uppercase">{settings.accentColor}</span>
          </label>
        </div>
      </div>

      {/* Typography */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="space-y-1.5">
          <Label>Font Family</Label>
          <Select
            value={settings.fontFamily}
            onValueChange={(val) => update({ fontFamily: val as FontFamilyId })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="sans">Inter (Modern Sans)</SelectItem>
              <SelectItem value="serif">Merriweather (Classic Serif)</SelectItem>
              <SelectItem value="mono">JetBrains Mono (Technical)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label>Text Density</Label>
          <Select
            value={settings.fontSize}
            onValueChange={(val) => update({ fontSize: val as FontSizeId })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="small">Compact (Fits more)</SelectItem>
              <SelectItem value="medium">Standard (Balanced)</SelectItem>
              <SelectItem value="large">Relaxed (Larger print)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Section Ordering & Visibility */}
      <div className="space-y-2.5">
        <Label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Section Order & Visibility
        </Label>
        <div className="space-y-2">
          {settings.sectionOrder.map((key, idx) => {
            const meta = SECTION_METADATA[key];
            if (!meta) return null;
            const isHidden = settings.hiddenSections.includes(key);
            return (
              <div
                key={key}
                className={cn(
                  'flex items-center justify-between rounded-xl border px-3.5 py-2.5 transition-colors',
                  isHidden
                    ? 'border-slate-200 bg-slate-50/70 opacity-65'
                    : 'border-slate-200 bg-white'
                )}
              >
                <div className="min-w-0 pr-3">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
                    {isHidden ? (
                      <EyeOff className="h-3.5 w-3.5 text-slate-400" />
                    ) : (
                      <Eye className="h-3.5 w-3.5 text-blue-600" />
                    )}
                    <span className="truncate">{meta.label}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 truncate">{meta.description}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    size="icon"
                    variant="ghost"
                    disabled={idx === 0}
                    onClick={() => moveSection(idx, -1)}
                    title="Move section up"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    disabled={idx === settings.sectionOrder.length - 1}
                    onClick={() => moveSection(idx, 1)}
                    title="Move section down"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </Button>
                  <Switch
                    checked={!isHidden}
                    onCheckedChange={() => toggleSectionVisibility(key)}
                    aria-label={`Toggle ${meta.label}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
