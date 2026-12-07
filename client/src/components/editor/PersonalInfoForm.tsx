import { Input } from '../ui/input';
import { Label } from '../ui/label';
import type { PersonalInfo } from '../../types/resume';

interface PersonalInfoFormProps {
  data: PersonalInfo;
  onChange: (next: PersonalInfo) => void;
}

export function PersonalInfoForm({ data, onChange }: PersonalInfoFormProps) {
  const updateField = (field: keyof PersonalInfo, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      <div className="space-y-1.5">
        <Label htmlFor="fullName">Full Name</Label>
        <Input
          id="fullName"
          placeholder="e.g. Aarav Sharma"
          value={data.fullName}
          onChange={(e) => updateField('fullName', e.target.value)}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="jobTitle">Target Role / Headline</Label>
        <Input
          id="jobTitle"
          placeholder="e.g. Full-Stack Software Engineer"
          value={data.jobTitle}
          onChange={(e) => updateField('jobTitle', e.target.value)}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="you@example.com"
          value={data.email}
          onChange={(e) => updateField('email', e.target.value)}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="phone">Phone</Label>
        <Input
          id="phone"
          placeholder="+1 (555) 234-8910"
          value={data.phone}
          onChange={(e) => updateField('phone', e.target.value)}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="location">Location</Label>
        <Input
          id="location"
          placeholder="San Francisco, CA"
          value={data.location}
          onChange={(e) => updateField('location', e.target.value)}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="website">Portfolio / Website</Label>
        <Input
          id="website"
          placeholder="https://yourportfolio.dev"
          value={data.website}
          onChange={(e) => updateField('website', e.target.value)}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="linkedin">LinkedIn</Label>
        <Input
          id="linkedin"
          placeholder="linkedin.com/in/username"
          value={data.linkedin}
          onChange={(e) => updateField('linkedin', e.target.value)}
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="github">GitHub</Label>
        <Input
          id="github"
          placeholder="github.com/username"
          value={data.github}
          onChange={(e) => updateField('github', e.target.value)}
        />
      </div>
    </div>
  );
}
