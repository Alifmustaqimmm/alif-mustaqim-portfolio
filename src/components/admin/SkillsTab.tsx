'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Edit2, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { deleteSkillAction, upsertSkillAction } from '@/app/admin/actions';
import { AVAILABLE_ICON_NAMES, DynamicIcon } from '@/components/icon-mapper';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { ConfirmDeleteButton } from './ConfirmDeleteButton';
import type { Skill } from '@/types/portfolio';

export function SkillsTab({ skills }: { skills: Skill[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Skill | null>(null);

  const [name, setName] = useState('');
  const [category, setCategory] = useState('Frontend');
  const [iconName, setIconName] = useState('Code2');
  const [proficiency, setProficiency] = useState(85);
  const [sortOrder, setSortOrder] = useState(0);
  const [isPublished, setIsPublished] = useState(true);
  const [saving, setSaving] = useState(false);

  function openCreate() {
    setEditing(null);
    setName('');
    setCategory('Frontend');
    setIconName('Code2');
    setProficiency(85);
    setSortOrder(skills.length + 1);
    setIsPublished(true);
    setOpen(true);
  }

  function openEdit(skill: Skill) {
    setEditing(skill);
    setName(skill.name);
    setCategory(skill.category);
    setIconName(skill.icon_name || 'Code2');
    setProficiency(skill.proficiency);
    setSortOrder(skill.sort_order);
    setIsPublished(skill.is_published);
    setOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await upsertSkillAction({
        id: editing?.id,
        name,
        category,
        icon_name: iconName,
        proficiency,
        sort_order: sortOrder,
        is_published: isPublished,
      });
      if (res.error) {
        toast.error(res.error);
      } else {
        toast.success(editing ? 'Skill updated.' : 'Skill added.');
        setOpen(false);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    const res = await deleteSkillAction(id);
    if (res.error) toast.error(res.error);
    else {
      toast.success('Skill deleted.');
      router.refresh();
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
        <div>
          <CardTitle>Skills &amp; Technologies</CardTitle>
          <CardDescription>
            Manage skill cards, categories, icons, and proficiency levels.
          </CardDescription>
        </div>
        <Button type="button" onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Add Skill
        </Button>
      </CardHeader>

      <CardContent>
        {skills.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#A1A1AA]">
            No skills created yet. Click &ldquo;Add Skill&rdquo; to create your first entry.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => (
              <div
                key={skill.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#09090B]/70 p-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                    <DynamicIcon name={skill.icon_name} className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-semibold text-[#FAFAFA]">
                        {skill.name}
                      </p>
                      {!skill.is_published && (
                        <Badge variant="warning">Draft</Badge>
                      )}
                    </div>
                    <p className="text-xs text-[#A1A1AA]">
                      {skill.category} • {skill.proficiency}%
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => openEdit(skill)}
                    aria-label={`Edit ${skill.name}`}
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                  </Button>
                  <ConfirmDeleteButton
                    itemName={skill.name}
                    onConfirm={() => handleDelete(skill.id)}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editing ? 'Edit Skill' : 'Add New Skill'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="skill-name">Skill Name</Label>
                <Input
                  id="skill-name"
                  required
                  placeholder="Next.js"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="skill-category">Category</Label>
                <Input
                  id="skill-category"
                  required
                  placeholder="Frontend"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label>Icon</Label>
                <Select value={iconName} onValueChange={setIconName}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {AVAILABLE_ICON_NAMES.map((icon) => (
                      <SelectItem key={icon} value={icon}>
                        {icon}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="skill-prof">Proficiency (%)</Label>
                <Input
                  id="skill-prof"
                  type="number"
                  min={0}
                  max={100}
                  required
                  value={proficiency}
                  onChange={(e) => setProficiency(Number(e.target.value))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="skill-order">Sort Order</Label>
                <Input
                  id="skill-order"
                  type="number"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#09090B]/70 p-3.5">
              <span className="text-sm text-[#FAFAFA]">Publish publicly</span>
              <Switch checked={isPublished} onCheckedChange={setIsPublished} />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="secondary" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? 'Saving...' : editing ? 'Update Skill' : 'Create Skill'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
