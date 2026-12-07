import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';

interface SummaryFormProps {
  value: string;
  onChange: (next: string) => void;
}

export function SummaryForm({ value, onChange }: SummaryFormProps) {
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label htmlFor="summary">Summary Statement</Label>
        <span className="text-[11px] text-slate-400">
          {wordCount} words • {value.length}/2500 chars
        </span>
      </div>
      <Textarea
        id="summary"
        rows={4}
        placeholder="Highlight your years of experience, core tech stack, and measurable impact..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <p className="text-xs text-slate-500">
        Tip: Keep your summary to 2–4 crisp sentences tailored to your target role.
      </p>
    </div>
  );
}
