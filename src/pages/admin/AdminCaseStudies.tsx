import { FormEvent, useEffect, useState, ChangeEvent } from "react";
import { Edit, Plus, Trash2, Upload, Sparkles, Star } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { portfolioCaseStudies, projectCategories } from "@/lib/portfolio-data";

type CategoryType = "Websites" | "Business Software" | "AI & Automation" | "Mobile Apps";
type AccentType = "cyan" | "orange" | "navy";

interface CaseStudyRow {
  id: string;
  title: string;
  category: CategoryType;
  industry: string;
  tag: string;
  is_featured: boolean;
  is_published: boolean;
  hero_metric: string;
  hero_metric_label: string;
  timeline: string;
  accent: AccentType;
  problem: string;
  solution: string;
  result: string;
  impact_stats: { label: string; value: string }[];
  stack: string[];
  preview_url: string;
  image_url: string;
  display_order: number;
}

const blankForm: Omit<CaseStudyRow, "id"> & { id?: string; stackText: string } = {
  title: "",
  category: "Websites",
  industry: "",
  tag: "",
  is_featured: false,
  is_published: true,
  hero_metric: "",
  hero_metric_label: "",
  timeline: "14 Days",
  accent: "cyan",
  problem: "",
  solution: "",
  result: "",
  impact_stats: [
    { label: "Speed", value: "0.7s" },
    { label: "Retention", value: "+45%" },
    { label: "Uptime", value: "99.9%" },
  ],
  stack: ["React 18", "TypeScript"],
  stackText: "React 18, TypeScript",
  preview_url: "",
  image_url: "",
  display_order: 0,
};

const editableCategories = projectCategories.filter((c) => c !== "All Solutions") as CategoryType[];

const AdminCaseStudies = () => {
  const [rows, setRows] = useState<CaseStudyRow[]>([]);
  const [form, setForm] = useState(blankForm);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadRows = async () => {
    if (!supabase) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError("");
    const { data, error: loadError } = await supabase
      .from("case_studies")
      .select("*")
      .order("display_order", { ascending: false });

    if (loadError) {
      setError(loadError.message);
    } else {
      const formatted = (data ?? []).map((row) => ({
        ...row,
        is_featured: Boolean(row.is_featured),
        is_published: row.is_published !== undefined ? Boolean(row.is_published) : true,
        impact_stats: Array.isArray(row.impact_stats)
          ? row.impact_stats
          : typeof row.impact_stats === "string"
          ? JSON.parse(row.impact_stats || "[]")
          : [],
        stack: Array.isArray(row.stack)
          ? row.stack
          : typeof row.stack === "string"
          ? JSON.parse(row.stack || "[]")
          : [],
      })) as CaseStudyRow[];
      setRows(formatted);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    loadRows();
  }, []);

  const resetForm = () => {
    setForm(blankForm);
    setIsEditing(false);
    setError("");
  };

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      setError("Image size must be under 1MB, or paste a /portfolio/... URL.");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") {
        setForm((prev) => ({ ...prev, image_url: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!supabase) return;

    setIsSaving(true);
    setError("");
    setSuccess("");

    const stackArray = form.stackText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      id: form.id || crypto.randomUUID(),
      title: form.title.trim(),
      category: form.category,
      industry: form.industry.trim(),
      tag: form.tag.trim() || form.category,
      is_featured: form.is_featured,
      is_published: form.is_published,
      hero_metric: form.hero_metric.trim(),
      hero_metric_label: form.hero_metric_label.trim(),
      timeline: form.timeline.trim(),
      accent: form.accent,
      problem: form.problem.trim(),
      solution: form.solution.trim(),
      result: form.result.trim(),
      impact_stats: form.impact_stats,
      stack: stackArray,
      preview_url: form.preview_url.trim(),
      image_url: form.image_url.trim() || null,
      display_order: Number(form.display_order) || 0,
    };

    const { error: saveError } = isEditing && form.id
      ? await supabase.from("case_studies").update(payload).eq("id", form.id)
      : await supabase.from("case_studies").insert(payload);

    if (saveError) {
      setError(saveError.message);
    } else {
      setSuccess(isEditing ? "Case study updated." : "Case study created.");
      resetForm();
      await loadRows();
    }
    setIsSaving(false);
  };

  const handleEdit = (row: CaseStudyRow) => {
    setForm({
      ...row,
      image_url: row.image_url || "",
      stackText: (row.stack || []).join(", "),
      impact_stats:
        row.impact_stats && row.impact_stats.length > 0
          ? row.impact_stats
          : blankForm.impact_stats,
    });
    setIsEditing(true);
    setSuccess("");
    setError("");
  };

  const handleDelete = async (row: CaseStudyRow) => {
    if (!supabase || !window.confirm(`Delete case study "${row.title}"?`)) return;
    const { error: deleteError } = await supabase.from("case_studies").delete().eq("id", row.id);
    if (deleteError) {
      setError(deleteError.message);
    } else {
      setSuccess("Case study deleted.");
      await loadRows();
    }
  };

  const handleSeedDefaults = async () => {
    if (!supabase) return;
    setIsSaving(true);
    setError("");
    setSuccess("");

    const payloads = portfolioCaseStudies.map((item, idx) => ({
      id: item.id,
      title: item.title,
      category: item.category,
      industry: item.industry,
      tag: item.tag,
      is_featured: Boolean(item.featured),
      is_published: true,
      hero_metric: item.heroMetric,
      hero_metric_label: item.heroMetricLabel,
      timeline: item.timeline,
      accent: item.accent,
      problem: item.problem,
      solution: item.solution,
      result: item.result,
      impact_stats: item.impactStats,
      stack: item.stack,
      preview_url: item.previewUrl,
      image_url: item.imageUrl || null,
      display_order: portfolioCaseStudies.length - idx,
    }));

    const { error: seedError } = await supabase.from("case_studies").insert(payloads);
    if (seedError) {
      setError(seedError.message);
    } else {
      setSuccess(`Seeded ${payloads.length} default case studies.`);
      await loadRows();
    }
    setIsSaving(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Case Studies Manager</h1>
          <p className="text-sm text-muted-foreground">
            Control which projects appear on the Landing Page (Featured) and on /case-studies.
          </p>
        </div>
        {rows.length === 0 && !isLoading && (
          <button
            type="button"
            onClick={handleSeedDefaults}
            disabled={isSaving}
            className="inline-flex items-center gap-2 rounded-lg bg-[#00A0E0] px-4 py-2 text-xs font-bold text-white hover:opacity-90"
          >
            <Sparkles size={14} />
            Seed 9 Default Case Studies
          </button>
        )}
      </div>

      {error && (
        <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}
      {success && (
        <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">
          {success}
        </div>
      )}

      {/* Create / Edit Form */}
      <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold text-foreground">
            {isEditing ? "Edit Case Study" : "Add New Case Study"}
          </h2>
          {isEditing && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-semibold text-muted-foreground hover:text-foreground"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold uppercase text-muted-foreground mb-1">
              Project Title *
            </label>
            <input
              required
              type="text"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g. High-Converting B2B Corporate Platform"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-muted-foreground mb-1">
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value as CategoryType }))}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            >
              {editableCategories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-muted-foreground mb-1">
              Tag
            </label>
            <input
              type="text"
              value={form.tag}
              onChange={(e) => setForm((p) => ({ ...p, tag: e.target.value }))}
              placeholder="Website & UI/UX"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-muted-foreground mb-1">
              Industry
            </label>
            <input
              type="text"
              value={form.industry}
              onChange={(e) => setForm((p) => ({ ...p, industry: e.target.value }))}
              placeholder="B2B & Enterprise"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-muted-foreground mb-1">
              Hero Metric
            </label>
            <input
              type="text"
              value={form.hero_metric}
              onChange={(e) => setForm((p) => ({ ...p, hero_metric: e.target.value }))}
              placeholder="+180%"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-muted-foreground mb-1">
              Metric Label
            </label>
            <input
              type="text"
              value={form.hero_metric_label}
              onChange={(e) => setForm((p) => ({ ...p, hero_metric_label: e.target.value }))}
              placeholder="Organic Traffic"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase text-muted-foreground mb-1">
              Challenge (Before) *
            </label>
            <textarea
              required
              rows={2}
              value={form.problem}
              onChange={(e) => setForm((p) => ({ ...p, problem: e.target.value }))}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-muted-foreground mb-1">
              Solution *
            </label>
            <textarea
              required
              rows={2}
              value={form.solution}
              onChange={(e) => setForm((p) => ({ ...p, solution: e.target.value }))}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-muted-foreground mb-1">
              Verified Result *
            </label>
            <textarea
              required
              rows={2}
              value={form.result}
              onChange={(e) => setForm((p) => ({ ...p, result: e.target.value }))}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold uppercase text-muted-foreground mb-1">
              Stack (comma-separated)
            </label>
            <input
              type="text"
              value={form.stackText}
              onChange={(e) => setForm((p) => ({ ...p, stackText: e.target.value }))}
              placeholder="React 18, TypeScript, Tailwind CSS"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-muted-foreground mb-1">
              Timeline
            </label>
            <input
              type="text"
              value={form.timeline}
              onChange={(e) => setForm((p) => ({ ...p, timeline: e.target.value }))}
              placeholder="18 Days"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase text-muted-foreground mb-1">
              Display Order
            </label>
            <input
              type="number"
              value={form.display_order}
              onChange={(e) => setForm((p) => ({ ...p, display_order: Number(e.target.value) }))}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div>
            <label className="block text-xs font-semibold uppercase text-muted-foreground mb-1">
              Preview Image URL or Upload
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={form.image_url}
                onChange={(e) => setForm((p) => ({ ...p, image_url: e.target.value }))}
                placeholder="/portfolio/b2b-platform.jpg"
                className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm"
              />
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-2 text-xs font-semibold hover:bg-secondary/80">
                <Upload size={14} />
                <span>Upload</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-4">
            <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) => setForm((p) => ({ ...p, is_featured: e.target.checked }))}
                className="h-4 w-4 rounded border-border"
              />
              <span>Featured on Landing Page</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => setForm((p) => ({ ...p, is_published: e.target.checked }))}
                className="h-4 w-4 rounded border-border"
              />
              <span>Published</span>
            </label>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSaving}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
        >
          <Plus size={16} />
          <span>{isSaving ? "Saving..." : isEditing ? "Update Case Study" : "Add Case Study"}</span>
        </button>
      </form>

      {/* Case Studies Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="border-b border-border px-6 py-4 flex items-center justify-between">
          <h2 className="font-display text-base font-semibold">Saved Case Studies ({rows.length})</h2>
        </div>
        {isLoading ? (
          <div className="p-6 text-sm text-muted-foreground">Loading case studies...</div>
        ) : rows.length === 0 ? (
          <div className="p-6 text-sm text-muted-foreground">
            No case studies in database yet. Click &ldquo;Seed 9 Default Case Studies&rdquo; above or add a new one.
          </div>
        ) : (
          <div className="divide-y divide-border">
            {rows.map((row) => (
              <div
                key={row.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-foreground">{row.title}</span>
                    <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium">
                      {row.category}
                    </span>
                    {row.is_featured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                        <Star size={11} /> Featured
                      </span>
                    )}
                    {!row.is_published && (
                      <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
                        Draft
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1">{row.result}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-mono text-muted-foreground mr-2">
                    Order: {row.display_order}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleEdit(row)}
                    className="inline-flex items-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium hover:bg-muted"
                  >
                    <Edit size={13} /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(row)}
                    className="inline-flex items-center gap-1 rounded-md border border-destructive/30 px-2.5 py-1.5 text-xs font-medium text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 size={13} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminCaseStudies;
