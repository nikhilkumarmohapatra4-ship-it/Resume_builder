import { ArrowDown, ArrowUp, Plus, Trash2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { createId } from '../../lib/utils';
import type { ExperienceItem } from '../../types/resume';

interface ExperienceFormProps {
  items: ExperienceItem[];
  onChange: (next: ExperienceItem[]) => void;
}

export function ExperienceForm({ items, onChange }: ExperienceFormProps) {
  const addItem = () => {
    onChange([
      ...items,
      {
        id: createId(),
        role: '',
        company: '',
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        bullets: [''],
      },
    ]);
  };

  const updateItem = (id: string, patch: Partial<ExperienceItem>) => {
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

  const updateBullet = (itemId: string, bulletIndex: number, text: string) => {
    const item = items.find((i) => i.id === itemId);
    if (!item) return;
    const bullets = [...item.bullets];
    bullets[bulletIndex] = text;
    updateItem(itemId, { bullets });
  };

  const addBullet = (itemId: string) => {
    const item = items.find((i) => i.id === itemId);
    if (!item) return;
    updateItem(itemId, { bullets: [...item.bullets, ''] });
  };

  const removeBullet = (itemId: string, bulletIndex: number) => {
    const item = items.find((i) => i.id === itemId);
    if (!item) return;
    updateItem(itemId, {
      bullets: item.bullets.filter((_, idx) => idx !== bulletIndex),
    });
  };

  return (
    <div className="space-y-4">
      {items.length === 0 && (
        <div className="rounded-lg border border-dashed border-slate-200 p-5 text-center text-sm text-slate-500">
          No experience entries yet. Add your roles or internships below.
        </div>
      )}

      {items.map((item, idx) => (
        <div
          key={item.id}
          className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Experience #{idx + 1}
            </span>
            <div className="flex items-center gap-1">
              <Button
                size="icon"
                variant="ghost"
                title="Move up"
                disabled={idx === 0}
                onClick={() => moveItem(idx, -1)}
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                title="Move down"
                disabled={idx === items.length - 1}
                onClick={() => moveItem(idx, 1)}
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                title="Delete experience"
                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                onClick={() => removeItem(item.id)}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label>Job Title / Role</Label>
              <Input
                placeholder="Software Engineer"
                value={item.role}
                onChange={(e) => updateItem(item.id, { role: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>Company</Label>
              <Input
                placeholder="Acme Corp"
                value={item.company}
                onChange={(e) => updateItem(item.id, { company: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>Location</Label>
              <Input
                placeholder="San Francisco, CA or Remote"
                value={item.location}
                onChange={(e) => updateItem(item.id, { location: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <Label>Start Date</Label>
                <Input
                  placeholder="Jun 2024"
                  value={item.startDate}
                  onChange={(e) => updateItem(item.id, { startDate: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <Label>End Date</Label>
                <Input
                  placeholder="Present"
                  disabled={item.current}
                  value={item.current ? 'Present' : item.endDate}
                  onChange={(e) => updateItem(item.id, { endDate: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-0.5">
            <Switch
              checked={item.current}
              onCheckedChange={(checked) =>
                updateItem(item.id, {
                  current: checked,
                  endDate: checked ? 'Present' : '',
                })
              }
            />
            <span className="text-xs text-slate-600">Currently working here</span>
          </div>

          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between">
              <Label>Key Achievements & Responsibilities</Label>
              <Button
                size="sm"
                variant="ghost"
                className="h-7 text-xs text-blue-600 hover:text-blue-700"
                onClick={() => addBullet(item.id)}
              >
                <Plus className="h-3.5 w-3.5" /> Add Bullet
              </Button>
            </div>
            {item.bullets.map((bullet, bIdx) => (
              <div key={bIdx} className="flex items-center gap-2">
                <span className="text-slate-400 text-sm">•</span>
                <Input
                  placeholder="Action verb + what you built + measurable outcome..."
                  value={bullet}
                  onChange={(e) => updateBullet(item.id, bIdx, e.target.value)}
                />
                <Button
                  size="icon"
                  variant="ghost"
                  className="shrink-0 text-slate-400 hover:text-red-600"
                  onClick={() => removeBullet(item.id, bIdx)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      ))}

      <Button variant="outline" className="w-full" onClick={addItem}>
        <Plus className="h-4 w-4" /> Add Work Experience
      </Button>
    </div>
  );
}
