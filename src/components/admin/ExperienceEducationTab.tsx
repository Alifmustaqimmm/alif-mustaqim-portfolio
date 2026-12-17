'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Briefcase, Edit2, GraduationCap, Plus } from 'lucide-react';
import { toast } from 'sonner';
import {
  deleteEducationAction,
  deleteExperienceAction,
  upsertEducationAction,
  upsertExperienceAction,
} from '@/app/admin/actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { ConfirmDeleteButton } from './ConfirmDeleteButton';
import type { Education, Experience } from '@/types/portfolio';

export function ExperienceEducationTab({
  experiences,
  education,
}: {
  experiences: Experience[];
  education: Education[];
}) {
  const router = useRouter();

  // Experience state
  const [expOpen, setExpOpen] = useState(false);
  const [editingExp, setEditingExp] = useState<Experience | null>(null);
  const [expTitle, setExpTitle] = useState('');
  const [expOrg, setExpOrg] = useState('');
  const [expType, setExpType] = useState('Internship');
  const [expLocation, setExpLocation] = useState('');
  const [expStart, setExpStart] = useState('');
  const [expEnd, setExpEnd] = useState('');
  const [expCurrent, setExpCurrent] = useState(false);
  const [expDesc, setExpDesc] = useState('');
  const [expHighlights, setExpHighlights] = useState('');
  const [expOrder, setExpOrder] = useState(0);
  const [expPub, setExpPub] = useState(true);
  const [savingExp, setSavingExp] = useState(false);

  // Education state
  const [eduOpen, setEduOpen] = useState(false);
  const [editingEdu, setEditingEdu] = useState<Education | null>(null);
  const [eduDegree, setEduDegree] = useState('');
  const [eduInst, setEduInst] = useState('');
  const [eduField, setEduField] = useState('');
  const [eduLoc, setEduLoc] = useState('');
  const [eduStart, setEduStart] = useState('');
  const [eduEnd, setEduEnd] = useState('');
  const [eduCurrent, setEduCurrent] = useState(false);
  const [eduGpa, setEduGpa] = useState('');
  const [eduDesc, setEduDesc] = useState('');
  const [eduOrder, setEduOrder] = useState(0);
  const [eduPub, setEduPub] = useState(true);
  const [savingEdu, setSavingEdu] = useState(false);

  function openCreateExp() {
    setEditingExp(null);
    setExpTitle('');
    setExpOrg('');
    setExpType('Internship');
    setExpLocation('Indonesia');
    setExpStart('');
    setExpEnd('');
    setExpCurrent(false);
    setExpDesc('');
    setExpHighlights('');
    setExpOrder(experiences.length + 1);
    setExpPub(true);
    setExpOpen(true);
  }

  function openEditExp(exp: Experience) {
    setEditingExp(exp);
    setExpTitle(exp.title);
    setExpOrg(exp.organization);
    setExpType(exp.employment_type);
    setExpLocation(exp.location ?? '');
    setExpStart(exp.start_date);
    setExpEnd(exp.end_date ?? '');
    setExpCurrent(exp.is_current);
    setExpDesc(exp.description);
    setExpHighlights(exp.highlights.join('\n'));
    setExpOrder(exp.sort_order);
    setExpPub(exp.is_published);
    setExpOpen(true);
  }

  async function submitExp(e: React.FormEvent) {
    e.preventDefault();
    setSavingExp(true);
    try {
      const res = await upsertExperienceAction({
        id: editingExp?.id,
        title: expTitle,
        organization: expOrg,
        employment_type: expType,
        location: expLocation || null,
        start_date: expStart,
        end_date: expEnd || null,
        is_current: expCurrent,
        description: expDesc,
        highlights: expHighlights
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean),
        sort_order: expOrder,
        is_published: expPub,
      });
      if (res.error) toast.error(res.error);
      else {
        toast.success(editingExp ? 'Experience updated.' : 'Experience added.');
        setExpOpen(false);
        router.refresh();
      }
    } finally {
      setSavingExp(false);
    }
  }

  function openCreateEdu() {
    setEditingEdu(null);
    setEduDegree('');
    setEduInst('');
    setEduField('');
    setEduLoc('Indonesia');
    setEduStart('');
    setEduEnd('');
    setEduCurrent(false);
    setEduGpa('');
    setEduDesc('');
    setEduOrder(education.length + 1);
    setEduPub(true);
    setEduOpen(true);
  }

  function openEditEdu(edu: Education) {
    setEditingEdu(edu);
    setEduDegree(edu.degree);
    setEduInst(edu.institution);
    setEduField(edu.field_of_study ?? '');
    setEduLoc(edu.location ?? '');
    setEduStart(edu.start_date);
    setEduEnd(edu.end_date ?? '');
    setEduCurrent(edu.is_current);
    setEduGpa(edu.gpa ?? '');
    setEduDesc(edu.description);
    setEduOrder(edu.sort_order);
    setEduPub(edu.is_published);
    setEduOpen(true);
  }

  async function submitEdu(e: React.FormEvent) {
    e.preventDefault();
    setSavingEdu(true);
    try {
      const res = await upsertEducationAction({
        id: editingEdu?.id,
        degree: eduDegree,
        institution: eduInst,
        field_of_study: eduField || null,
        location: eduLoc || null,
        start_date: eduStart,
        end_date: eduEnd || null,
        is_current: eduCurrent,
        gpa: eduGpa || null,
        description: eduDesc,
        sort_order: eduOrder,
        is_published: eduPub,
      });
      if (res.error) toast.error(res.error);
      else {
        toast.success(editingEdu ? 'Education updated.' : 'Education added.');
        setEduOpen(false);
        router.refresh();
      }
    } finally {
      setSavingEdu(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Experiences Card */}
      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Briefcase className="h-5 w-5 text-[#A855F7]" />
            <div>
              <CardTitle>Work &amp; Internship Experience</CardTitle>
              <CardDescription>
                Manage your career timeline, roles, and internships.
              </CardDescription>
            </div>
          </div>
          <Button type="button" onClick={openCreateExp}>
            <Plus className="h-4 w-4" />
            Add Experience
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {experiences.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#A1A1AA]">
              No experience entries yet.
            </p>
          ) : (
            experiences.map((exp) => (
              <div
                key={exp.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-[#09090B]/70 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-display text-sm font-semibold text-[#FAFAFA]">
                      {exp.title}
                    </h4>
                    <Badge>{exp.employment_type}</Badge>
                    {!exp.is_published && <Badge variant="warning">Draft</Badge>}
                  </div>
                  <p className="mt-1 text-xs text-[#C4B5FD]">
                    {exp.organization} • {exp.start_date} —{' '}
                    {exp.is_current ? 'Present' : exp.end_date}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => openEditExp(exp)}
                    aria-label={`Edit ${exp.title}`}
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                  </Button>
                  <ConfirmDeleteButton
                    itemName={exp.title}
                    onConfirm={async () => {
                      const res = await deleteExperienceAction(exp.id);
                      if (res.error) toast.error(res.error);
                      else {
                        toast.success('Experience deleted.');
                        router.refresh();
                      }
                    }}
                  />
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Education Card */}
      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <GraduationCap className="h-5 w-5 text-[#8B5CF6]" />
            <div>
              <CardTitle>Education</CardTitle>
              <CardDescription>
                Manage your degrees, institutions, and academic timelines.
              </CardDescription>
            </div>
          </div>
          <Button type="button" onClick={openCreateEdu}>
            <Plus className="h-4 w-4" />
            Add Education
          </Button>
        </CardHeader>
        <CardContent className="space-y-3">
          {education.length === 0 ? (
            <p className="py-6 text-center text-sm text-[#A1A1AA]">
              No education entries yet.
            </p>
          ) : (
            education.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-[#09090B]/70 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-display text-sm font-semibold text-[#FAFAFA]">
                      {edu.degree}
                    </h4>
                    {!edu.is_published && <Badge variant="warning">Draft</Badge>}
                  </div>
                  <p className="mt-1 text-xs text-[#C4B5FD]">
                    {edu.institution} • {edu.start_date} —{' '}
                    {edu.is_current ? 'Present' : edu.end_date}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => openEditEdu(edu)}
                    aria-label={`Edit ${edu.degree}`}
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                  </Button>
                  <ConfirmDeleteButton
                    itemName={edu.degree}
                    onConfirm={async () => {
                      const res = await deleteEducationAction(edu.id);
                      if (res.error) toast.error(res.error);
                      else {
                        toast.success('Education deleted.');
                        router.refresh();
                      }
                    }}
                  />
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Experience Dialog */}
      <Dialog open={expOpen} onOpenChange={setExpOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingExp ? 'Edit Experience' : 'Add Experience'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={submitExp} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="exp-title">Role / Title</Label>
                <Input
                  id="exp-title"
                  required
                  value={expTitle}
                  onChange={(e) => setExpTitle(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="exp-org">Company / Organization</Label>
                <Input
                  id="exp-org"
                  required
                  value={expOrg}
                  onChange={(e) => setExpOrg(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="exp-type">Type (e.g. Internship)</Label>
                <Input
                  id="exp-type"
                  required
                  value={expType}
                  onChange={(e) => setExpType(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="exp-start">Start Date</Label>
                <Input
                  id="exp-start"
                  required
                  placeholder="Jan 2025"
                  value={expStart}
                  onChange={(e) => setExpStart(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="exp-end">End Date</Label>
                <Input
                  id="exp-end"
                  disabled={expCurrent}
                  placeholder="Dec 2025"
                  value={expEnd}
                  onChange={(e) => setExpEnd(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="exp-loc">Location</Label>
                <Input
                  id="exp-loc"
                  value={expLocation}
                  onChange={(e) => setExpLocation(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="exp-order">Sort Order</Label>
                <Input
                  id="exp-order"
                  type="number"
                  value={expOrder}
                  onChange={(e) => setExpOrder(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="exp-desc">Description</Label>
              <Textarea
                id="exp-desc"
                rows={3}
                required
                value={expDesc}
                onChange={(e) => setExpDesc(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="exp-high">Key Highlights (one per line)</Label>
              <Textarea
                id="exp-high"
                rows={3}
                value={expHighlights}
                onChange={(e) => setExpHighlights(e.target.value)}
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#09090B]/70 p-3.5">
                <span className="text-sm text-[#FAFAFA]">Currently Working Here</span>
                <Switch checked={expCurrent} onCheckedChange={setExpCurrent} />
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#09090B]/70 p-3.5">
                <span className="text-sm text-[#FAFAFA]">Publish Publicly</span>
                <Switch checked={expPub} onCheckedChange={setExpPub} />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={() => setExpOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={savingExp}>
                {savingExp ? 'Saving...' : 'Save Experience'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Education Dialog */}
      <Dialog open={eduOpen} onOpenChange={setEduOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingEdu ? 'Edit Education' : 'Add Education'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={submitEdu} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="edu-degree">Degree / Program</Label>
                <Input
                  id="edu-degree"
                  required
                  value={eduDegree}
                  onChange={(e) => setEduDegree(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edu-inst">Institution</Label>
                <Input
                  id="edu-inst"
                  required
                  value={eduInst}
                  onChange={(e) => setEduInst(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="edu-field">Field of Study</Label>
                <Input
                  id="edu-field"
                  value={eduField}
                  onChange={(e) => setEduField(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edu-gpa">GPA (optional)</Label>
                <Input
                  id="edu-gpa"
                  value={eduGpa}
                  onChange={(e) => setEduGpa(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="edu-start">Start Year</Label>
                <Input
                  id="edu-start"
                  required
                  value={eduStart}
                  onChange={(e) => setEduStart(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edu-end">End Year</Label>
                <Input
                  id="edu-end"
                  disabled={eduCurrent}
                  value={eduEnd}
                  onChange={(e) => setEduEnd(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edu-order">Sort Order</Label>
                <Input
                  id="edu-order"
                  type="number"
                  value={eduOrder}
                  onChange={(e) => setEduOrder(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edu-loc">Location</Label>
              <Input
                id="edu-loc"
                value={eduLoc}
                onChange={(e) => setEduLoc(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edu-desc">Description</Label>
              <Textarea
                id="edu-desc"
                rows={3}
                value={eduDesc}
                onChange={(e) => setEduDesc(e.target.value)}
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#09090B]/70 p-3.5">
                <span className="text-sm text-[#FAFAFA]">Currently Studying</span>
                <Switch checked={eduCurrent} onCheckedChange={setEduCurrent} />
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#09090B]/70 p-3.5">
                <span className="text-sm text-[#FAFAFA]">Publish Publicly</span>
                <Switch checked={eduPub} onCheckedChange={setEduPub} />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={() => setEduOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={savingEdu}>
                {savingEdu ? 'Saving...' : 'Save Education'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
