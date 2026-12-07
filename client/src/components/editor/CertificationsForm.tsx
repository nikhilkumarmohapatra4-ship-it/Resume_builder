import { Plus, Trash2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { createId } from '../../lib/utils';
import type { CertificationItem } from '../../types/resume';

interface CertificationsFormProps {
  items: CertificationItem[];
  onChange: (next: CertificationItem[]) => void;
}

export function CertificationsForm({ items, onChange }: CertificationsFormProps) {
  const addItem = () => {
    onChange([
      ...items,
      {
        id: createId(),
        name: '',
        issuer: '',
        date: '',
        url: '',
      },
    ]);
  };

  const updateItem = (id: string, patch: Partial<CertificationItem>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  };

  const removeItem = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-4">
      {items.length === 0 && (
        <div className="rounded-lg border border-dashed border-slate-200 p-5 text-center text-sm text-slate-500">
          No certifications or awards added yet.
        </div>
      )}

      {items.map((item, idx) => (
        <div
          key={item.id}
          className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Credential #{idx + 1}
            </span>
            <Button
              size="icon"
              variant="ghost"
              className="text-red-600 hover:text-red-700 hover:bg-red-50"
              onClick={() => removeItem(item.id)}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1 sm:col-span-2">
              <Label>Certification / Award Name</Label>
              <Input
                placeholder="AWS Certified Developer – Associate"
                value={item.name}
                onChange={(e) => updateItem(item.id, { name: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>Issuing Organization</Label>
              <Input
                placeholder="Amazon Web Services"
                value={item.issuer}
                onChange={(e) => updateItem(item.id, { issuer: e.target.value })}
              />
            </div>
            <div className="space-y-1">
              <Label>Date</Label>
              <Input
                placeholder="Jan 2025"
                value={item.date}
                onChange={(e) => updateItem(item.id, { date: e.target.value })}
              />
            </div>
          </div>
        </div>
      ))}

      <Button variant="outline" className="w-full" onClick={addItem}>
        <Plus className="h-4 w-4" /> Add Certification / Award
      </Button>
    </div>
  );
}
