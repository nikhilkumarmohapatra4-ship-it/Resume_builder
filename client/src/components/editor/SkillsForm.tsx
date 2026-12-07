import { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { createId } from '../../lib/utils';
import type { SkillGroup } from '../../types/resume';

interface SkillsFormProps {
  groups: SkillGroup[];
  onChange: (next: SkillGroup[]) => void;
}

export function SkillsForm({ groups, onChange }: SkillsFormProps) {
  const [skillInputs, setSkillInputs] = useState<Record<string, string>>({});

  const addGroup = () => {
    onChange([
      ...groups,
      {
        id: createId(),
        category: '',
        items: [],
      },
    ]);
  };

  const updateGroup = (id: string, patch: Partial<SkillGroup>) => {
    onChange(groups.map((g) => (g.id === id ? { ...g, ...patch } : g)));
  };

  const removeGroup = (id: string) => {
    onChange(groups.filter((g) => g.id !== id));
  };

  const addSkillItems = (group: SkillGroup) => {
    const raw = (skillInputs[group.id] || '').trim();
    if (!raw) return;
    const tokens = raw
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s && !group.items.includes(s));
    if (tokens.length > 0) {
      updateGroup(group.id, { items: [...group.items, ...tokens] });
    }
    setSkillInputs((prev) => ({ ...prev, [group.id]: '' }));
  };

  const removeSkillItem = (group: SkillGroup, skill: string) => {
    updateGroup(group.id, {
      items: group.items.filter((i) => i !== skill),
    });
  };

  return (
    <div className="space-y-4">
      {groups.length === 0 && (
        <div className="rounded-lg border border-dashed border-slate-200 p-5 text-center text-sm text-slate-500">
          No skill groups yet. Group your skills by Frontend, Backend, Tools, etc.
        </div>
      )}

      {groups.map((group, idx) => (
        <div
          key={group.id}
          className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Skill Category #{idx + 1}
            </span>
            <Button
              size="icon"
              variant="ghost"
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
              onClick={() => removeGroup(group.id)}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>

          <div className="space-y-1">
            <Label>Category Name</Label>
            <Input
              placeholder="e.g. Frontend, Backend, Cloud & DevOps"
              value={group.category}
              onChange={(e) => updateGroup(group.id, { category: e.target.value })}
            />
          </div>

          <div className="space-y-1.5">
            <Label>Skills</Label>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((skill) => (
                <Badge key={skill} variant="default" className="pr-1.5">
                  {skill}
                  <button
                    type="button"
                    className="ml-1 rounded-full p-0.5 hover:bg-blue-100 cursor-pointer"
                    onClick={() => removeSkillItem(group, skill)}
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
            <div className="flex gap-2 pt-1">
              <Input
                placeholder="Add skill(s) separated by comma and press Enter"
                value={skillInputs[group.id] || ''}
                onChange={(e) =>
                  setSkillInputs((prev) => ({
                    ...prev,
                    [group.id]: e.target.value,
                  }))
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ',') {
                    e.preventDefault();
                    addSkillItems(group);
                  }
                }}
              />
              <Button variant="secondary" onClick={() => addSkillItems(group)}>
                Add
              </Button>
            </div>
          </div>
        </div>
      ))}

      <Button variant="outline" className="w-full" onClick={addGroup}>
        <Plus className="h-4 w-4" /> Add Skill Category
      </Button>
    </div>
  );
}
