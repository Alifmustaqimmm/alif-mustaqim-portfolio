'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Edit2, Eye, EyeOff, FolderGit2, Plus, Star } from 'lucide-react';
import { toast } from 'sonner';
import {
  deleteProjectAction,
  toggleProjectPublishAction,
  upsertProjectAction,
} from '@/app/admin/actions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { slugify } from '@/lib/validation';
import { ConfirmDeleteButton } from './ConfirmDeleteButton';
import { FileUploadField } from './FileUploadField';
import type { Project } from '@/types/portfolio';

export function ProjectsTab({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState('Full-Stack Web');
  const [shortDescription, setShortDescription] = useState('');
  const [fullDescription, setFullDescription] = useState('');
  const [techStackText, setTechStackText] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [githubUrl, setGithubUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [isFeatured, setIsFeatured] = useState(true);
  const [isPublished, setIsPublished] = useState(true);
  const [sortOrder, setSortOrder] = useState(0);
  const [saving, setSaving] = useState(false);

  function openCreate() {
    setEditing(null);
    setTitle('');
    setSlug('');
    setCategory('Full-Stack Web');
    setShortDescription('');
    setFullDescription('');
    setTechStackText('Next.js, TypeScript, Tailwind CSS, Supabase');
    setThumbnailUrl(null);
    setGithubUrl('');
    setLiveUrl('');
    setIsFeatured(true);
    setIsPublished(true);
    setSortOrder(projects.length + 1);
    setOpen(true);
  }

  function openEdit(project: Project) {
    setEditing(project);
    setTitle(project.title);
    setSlug(project.slug);
    setCategory(project.category);
    setShortDescription(project.short_description);
    setFullDescription(project.full_description);
    setTechStackText(project.tech_stack.join(', '));
    setThumbnailUrl(project.thumbnail_url);
    setGithubUrl(project.github_url ?? '');
    setLiveUrl(project.live_url ?? '');
    setIsFeatured(project.is_featured);
    setIsPublished(project.is_published);
    setSortOrder(project.sort_order);
    setOpen(true);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await upsertProjectAction({
        id: editing?.id,
        title,
        slug: slug || slugify(title),
        short_description: shortDescription,
        full_description: fullDescription,
        category,
        tech_stack: techStackText
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        thumbnail_url: thumbnailUrl,
        gallery_urls: editing?.gallery_urls ?? [],
        github_url: githubUrl || null,
        live_url: liveUrl || null,
        is_featured: isFeatured,
        is_published: isPublished,
        sort_order: sortOrder,
      });

      if (res.error) {
        toast.error(res.error);
      } else {
        toast.success(editing ? 'Project updated.' : 'Project created.');
        setOpen(false);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleTogglePublish(project: Project) {
    const res = await toggleProjectPublishAction(
      project.id,
      project.slug,
      !project.is_published
    );
    if (res.error) toast.error(res.error);
    else {
      toast.success(
        project.is_published ? 'Project unpublished.' : 'Project published!'
      );
      router.refresh();
    }
  }

  async function handleDelete(project: Project) {
    const res = await deleteProjectAction(project.id, project.slug);
    if (res.error) toast.error(res.error);
    else {
      toast.success('Project deleted.');
      router.refresh();
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
        <div>
          <CardTitle>Projects</CardTitle>
          <CardDescription>
            Create, edit, publish, unpublish, or remove portfolio projects.
          </CardDescription>
        </div>
        <Button type="button" onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Add Project
        </Button>
      </CardHeader>

      <CardContent>
        {projects.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#A1A1AA]">
            No projects added yet.
          </p>
        ) : (
          <div className="space-y-4">
            {projects.map((project) => (
              <div
                key={project.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#09090B]/70 p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4">
                  <div className="relative flex h-16 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#18181B]">
                    {project.thumbnail_url ? (
                      <Image
                        src={project.thumbnail_url}
                        alt={project.title}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <FolderGit2 className="h-6 w-6 text-[#8B5CF6]" />
                    )}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-display text-base font-semibold text-[#FAFAFA]">
                        {project.title}
                      </h4>
                      <Badge>{project.category}</Badge>
                      {project.is_featured && (
                        <Badge variant="secondary">
                          <Star className="h-3 w-3 fill-[#A855F7] text-[#A855F7]" />
                          Featured
                        </Badge>
                      )}
                      <Badge variant={project.is_published ? 'success' : 'warning'}>
                        {project.is_published ? 'Published' : 'Unpublished'}
                      </Badge>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-[#A1A1AA]">
                      {project.short_description}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleTogglePublish(project)}
                  >
                    {project.is_published ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" />
                        Unpublish
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" />
                        Publish
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => openEdit(project)}
                    aria-label={`Edit ${project.title}`}
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                  </Button>
                  <ConfirmDeleteButton
                    itemName={project.title}
                    onConfirm={() => handleDelete(project)}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>
              {editing ? 'Edit Project' : 'Create New Project'}
            </DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="proj-title">Project Title</Label>
                <Input
                  id="proj-title"
                  required
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (!editing) setSlug(slugify(e.target.value));
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="proj-slug">URL Slug</Label>
                <Input
                  id="proj-slug"
                  required
                  value={slug}
                  onChange={(e) => setSlug(slugify(e.target.value))}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="proj-category">Category</Label>
                <Input
                  id="proj-category"
                  required
                  placeholder="Full-Stack Web"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="proj-order">Sort Order</Label>
                <Input
                  id="proj-order"
                  type="number"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="proj-short">Short Description</Label>
              <Textarea
                id="proj-short"
                rows={2}
                required
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="proj-full">
                Full Project Description (shown on detail page)
              </Label>
              <Textarea
                id="proj-full"
                rows={5}
                value={fullDescription}
                onChange={(e) => setFullDescription(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="proj-tech">Tech Stack (comma-separated)</Label>
              <Input
                id="proj-tech"
                placeholder="Next.js, TypeScript, Tailwind CSS, Supabase"
                value={techStackText}
                onChange={(e) => setTechStackText(e.target.value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="proj-github">GitHub Repository URL</Label>
                <Input
                  id="proj-github"
                  type="url"
                  placeholder="https://github.com/username/repo"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="proj-live">Live Demo URL</Label>
                <Input
                  id="proj-live"
                  type="url"
                  placeholder="https://your-demo.vercel.app"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                />
              </div>
            </div>

            <FileUploadField
              label="Project Thumbnail"
              bucket="project-images"
              value={thumbnailUrl}
              onUploaded={(url) => setThumbnailUrl(url)}
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#09090B]/70 p-3.5">
                <span className="text-sm text-[#FAFAFA]">Mark as Featured</span>
                <Switch checked={isFeatured} onCheckedChange={setIsFeatured} />
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#09090B]/70 p-3.5">
                <span className="text-sm text-[#FAFAFA]">Publish Publicly</span>
                <Switch checked={isPublished} onCheckedChange={setIsPublished} />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="secondary" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? 'Saving...' : editing ? 'Update Project' : 'Create Project'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
