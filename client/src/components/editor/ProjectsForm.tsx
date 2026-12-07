import { useState } from 'react';
import { ArrowDown, ArrowUp, Plus, Trash2, X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { createId } from '../../lib/utils';
import type { ProjectItem } from '../../types/resume';

interface ProjectsFormProps {
  items: ProjectItem[];
  onChange: (next: ProjectItem[]) => void;
}

export function ProjectsForm({ items, onChange }: ProjectsFormProps) {
  const [techInputs, setTechInputs] = useState<Record<string, string>>({});

  const addItem = () => {
    onChange([
      ...items,
      {
        id: createId(),
        name: '',
        role: '',
        techStack: [],
        startDate: '',
        endDate: '',
        url: '',
        bullets: [''],
      },
    ]);
  };

  const updateItem = (id: string, patch: Partial<ProjectItem>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const removeItem = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    onChange(copy);
  };

  const addTechTag = (item: ProjectItem) => {
    const raw = (techInputs[item.id] || '').trim();
    if (!raw) return;
    const tokens = raw
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s && !item.techStack.includes(s));
    if (tokens.length > 0) {
      updateItem(item.id, { techStack: [...item.techStack, ...tokens] });
    }
    setTechInputs((prev) => ({ ...prev, [item.id]: '' }));
  };

  const removeTechTag = (item: ProjectItem, tag: string) => {
    updateItem(item.id, {
      techStack: item.techStack.filter((t) => t !== tag),
    });
  };

  return (
    <div className="space-y-4">
      {items.length === 0 && (
        <div className="rounded-lg border border-dashed border-slate-200 p-5 text-center text-sm text-slate-500">
          No projects added yet. Showcase your key builds and technical projects.
        </div>
      )}

      {items.map((item, idx) => (
        <div
          key={item.id}
          className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Project #{idx + 1}
            </span>
            <div className="flex items-center gap-1">
              <Button
                size="icon"
                variant="ghost"
                disabled={idx === 0}
                onClick={() => moveItem(idx, -1)}
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                disabled={idx === items.length - 1}
                onClick={() => moveItem(idx, 1)}
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                onClick={() => removeItem(item.id)}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label>Project Name</Label>
              <Input
                placeholder="Resume Builder Web Application"
                value={item.name}
                onChange={(e) => updateItem(item.id, { name: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>Role / Context</Label>
              <Input
                placeholder="Full-Stack Developer"
                value={item.role}
                onChange={(e) => updateItem(item.id, { role: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>Project URL / Repository</Label>
              <Input
                placeholder="https://github.com/..."
                value={item.url}
                onChange={(e) => updateItem(item.id, { url: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <Label>Start Date</Label>
                <Input
                  placeholder="Jun 2025"
                  value={item.startDate}
                  onChange={(e) => updateItem(item.id, { startDate: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <Label>End Date</Label>
                <Input
                  placeholder="Aug 2025"
                  value={item.endDate}
                  onChange={(e) => updateItem(item.id, { endDate: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Tech Stack</Label>
            <div className="flex flex-wrap gap-1.5 mb-1.5">
              {item.techStack.map((tag) => (
                <Badge key={tag} variant="secondary" className="pr-1.5">
                  {tag}
                  <button
                    type="button"
                    className="ml-1 rounded-full p-0.5 hover:bg-slate-200 cursor-pointer"
                    onClick={() => removeTechTag(item, tag)}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Type technology (e.g. React, Node.js) and press Enter"
                value={techInputs[item.id] || ''}
                onChange={(e) =>
                  setTechInputs((prev) => ({ ...prev, [item.id]: e.target.value }))
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ',') {
                    e.preventDefault();
                    addTechTag(item);
                  }
                }}
              />
              <Button variant="secondary" onClick={() => addTechTag(item)}>
                Add
              </Button>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between">
              <Label>Highlights</Label>
              <Button
                size="sm"
                variant="ghost"
                className="h-7 text-xs text-blue-600 hover:text-blue-700"
                onClick={() => updateItem(item.id, { bullets: [...item.bullets, ''] })}
              >
                <Plus className="h-3.5 w-3.5" /> Add Bullet
              </Button>
            </div>
            {item.bullets.map((bullet, bIdx) => (
              <div key={bIdx} className="flex items-center gap-2">
                <span className="text-slate-400 text-sm">•</span>
                <Input
                  placeholder="Describe architecture, features, or impact..."
                  value={bullet}
                  onChange={(e) => {
                    const nextBullets = [...item.bullets];
                    nextBullets[bIdx] = e.target.value;
                    updateItem(item.id, { bullets: nextBullets });
                  }}
                />
                <Button
                  size="icon"
                  variant="ghost"
                  className="shrink-0 text-slate-400 hover:text-red-600"
                  onClick={() =>
                    updateItem(item.id, {
                      bullets: item.bullets.filter((_, i) => i !== bIdx),
                    })
                  }
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      ))}

      <Button variant="outline" className="w-full" onClick={addItem}>
        <Plus className="h-4 w-4" /> Add Project
      </Button>
    </div>
  );
}
