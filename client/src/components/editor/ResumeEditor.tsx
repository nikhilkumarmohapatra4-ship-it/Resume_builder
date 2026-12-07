import {
  Award,
  Briefcase,
  FileText,
  FolderGit2,
  GraduationCap,
  Palette,
  PenLine,
  User,
  Wrench,
} from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { PersonalInfoForm } from './PersonalInfoForm';
import { SummaryForm } from './SummaryForm';
import { ExperienceForm } from './ExperienceForm';
import { ProjectsForm } from './ProjectsForm';
import { EducationForm } from './EducationForm';
import { SkillsForm } from './SkillsForm';
import { CertificationsForm } from './CertificationsForm';
import { DesignCustomizer } from './DesignCustomizer';
import type { Resume } from '../../types/resume';

interface ResumeEditorProps {
  resume: Resume;
  onChange: (updater: (prev: Resume) => Resume) => void;
}

export function ResumeEditor({ resume, onChange }: ResumeEditorProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="border-b border-slate-200 bg-white px-4 py-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex-1 min-w-0">
            <Label htmlFor="resumeTitle" className="text-[11px] uppercase tracking-wide text-slate-400">
              Document Name
            </Label>
            <Input
              id="resumeTitle"
              value={resume.title}
              onChange={(e) =>
                onChange((prev) => ({ ...prev, title: e.target.value }))
              }
              className="mt-1 h-8 font-medium"
              placeholder="e.g. Full-Stack Engineer Resume"
            />
          </div>
        </div>
      </div>

      <Tabs defaultValue="content" className="flex flex-col flex-1 min-h-0">
        <div className="border-b border-slate-200 bg-slate-50/70 px-4 py-2">
          <TabsList className="w-full grid grid-cols-2">
            <TabsTrigger value="content">
              <PenLine className="h-3.5 w-3.5" /> Resume Content
            </TabsTrigger>
            <TabsTrigger value="design">
              <Palette className="h-3.5 w-3.5" /> Design & Layout
            </TabsTrigger>
          </TabsList>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <TabsContent value="content" className="space-y-3">
            <Accordion
              type="multiple"
              defaultValue={['personal', 'summary', 'experience', 'projects']}
              className="space-y-3"
            >
              <AccordionItem value="personal">
                <AccordionTrigger>
                  <span className="flex items-center gap-2.5">
                    <User className="h-4 w-4 text-blue-600" />
                    Personal Information
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <PersonalInfoForm
                    data={resume.personalInfo}
                    onChange={(personalInfo) =>
                      onChange((prev) => ({ ...prev, personalInfo }))
                    }
                  />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="summary">
                <AccordionTrigger>
                  <span className="flex items-center gap-2.5">
                    <FileText className="h-4 w-4 text-blue-600" />
                    Professional Summary
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <SummaryForm
                    value={resume.summary}
                    onChange={(summary) => onChange((prev) => ({ ...prev, summary }))}
                  />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="experience">
                <AccordionTrigger>
                  <span className="flex items-center gap-2.5">
                    <Briefcase className="h-4 w-4 text-blue-600" />
                    Work Experience
                    <Badge variant="secondary">{resume.experience.length}</Badge>
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <ExperienceForm
                    items={resume.experience}
                    onChange={(experience) =>
                      onChange((prev) => ({ ...prev, experience }))
                    }
                  />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="projects">
                <AccordionTrigger>
                  <span className="flex items-center gap-2.5">
                    <FolderGit2 className="h-4 w-4 text-blue-600" />
                    Projects
                    <Badge variant="secondary">{resume.projects.length}</Badge>
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <ProjectsForm
                    items={resume.projects}
                    onChange={(projects) =>
                      onChange((prev) => ({ ...prev, projects }))
                    }
                  />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="education">
                <AccordionTrigger>
                  <span className="flex items-center gap-2.5">
                    <GraduationCap className="h-4 w-4 text-blue-600" />
                    Education
                    <Badge variant="secondary">{resume.education.length}</Badge>
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <EducationForm
                    items={resume.education}
                    onChange={(education) =>
                      onChange((prev) => ({ ...prev, education }))
                    }
                  />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="skills">
                <AccordionTrigger>
                  <span className="flex items-center gap-2.5">
                    <Wrench className="h-4 w-4 text-blue-600" />
                    Technical Skills
                    <Badge variant="secondary">{resume.skills.length}</Badge>
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <SkillsForm
                    groups={resume.skills}
                    onChange={(skills) => onChange((prev) => ({ ...prev, skills }))}
                  />
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="certifications">
                <AccordionTrigger>
                  <span className="flex items-center gap-2.5">
                    <Award className="h-4 w-4 text-blue-600" />
                    Certifications & Awards
                    <Badge variant="secondary">{resume.certifications.length}</Badge>
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <CertificationsForm
                    items={resume.certifications}
                    onChange={(certifications) =>
                      onChange((prev) => ({ ...prev, certifications }))
                    }
                  />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </TabsContent>

          <TabsContent value="design">
            <DesignCustomizer
              settings={resume.settings}
              onChange={(settings) => onChange((prev) => ({ ...prev, settings }))}
            />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
