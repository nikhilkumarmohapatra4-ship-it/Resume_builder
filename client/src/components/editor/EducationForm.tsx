import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { createId } from '../../lib/utils';
import type { EducationItem } from '../../types/resume';

interface EducationFormProps {
  items: EducationItem[];
  onChange: (next: EducationItem[]) => void;
}

export function EducationForm({ items, onChange }: EducationFormProps) {
  const addItem = () => {
    onChange([
      ...items,
      {
        id: createId(),
        degree: '',
        institution: '',
        location: '',
        graduationDate: '',
        gpa: '',
        highlights: '',
      },
    ]);
  };

  const updateItem = (id: string, patch: Partial<EducationItem>) => {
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

  return (
    <div className="space-y-4">
      {items.length === 0 && (
        <div className="rounded-lg border border-dashed border-slate-200 p-5 text-center text-sm text-slate-500">
          No education entries yet. Add your degrees or coursework below.
        </div>
      )}

      {items.map((item, idx) => (
        <div
          key={item.id}
          className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Education #{idx + 1}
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
            <div className="space-y-1 sm:col-span-2">
              <Label>Degree & Major</Label>
              <Input
                placeholder="B.S. in Computer Science"
                value={item.degree}
                onChange={(e) => updateItem(item.id, { degree: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>Institution</Label>
              <Input
                placeholder="University Name"
                value={item.institution}
                onChange={(e) => updateItem(item.id, { institution: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>Location</Label>
              <Input
                placeholder="City, State"
                value={item.location}
                onChange={(e) => updateItem(item.id, { location: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>Graduation Date</Label>
              <Input
                placeholder="May 2025"
                value={item.graduationDate}
                onChange={(e) => updateItem(item.id, { graduationDate: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>GPA / Grade (optional)</Label>
              <Input
                placeholder="3.85 / 4.0"
                value={item.gpa}
                onChange={(e) => updateItem(item.id, { gpa: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label>Relevant Coursework / Honors (optional)</Label>
            <Textarea
              rows={2}
              placeholder="Dean's List, Distributed Systems, Algorithms..."
              value={item.highlights}
              onChange={(e) => updateItem(item.id, { highlights: e.target.value })}
            />
          </div>
        </div>
      ))}

      <Button variant="outline" className="w-full" onClick={addItem}>
        <Plus className="h-4 w-4" /> Add Education
      </Button>
    </div>
  );
}
