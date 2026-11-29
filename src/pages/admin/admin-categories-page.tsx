import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, Pencil, Tags } from "lucide-react"
import { useState } from "react"
import { useForm } from "react-hook-form"

import { EmptyState } from "@/components/common/empty-state"
import { ErrorState } from "@/components/common/error-state"
import { TextareaField, TextField } from "@/components/common/form-fields"
import { TableSkeleton } from "@/components/common/loading-skeletons"
import { PageHeader } from "@/components/common/page-header"
import { CATEGORY_ICONS } from "@/components/property/category-icon"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { FieldGroup } from "@/components/ui/field"
import { Switch } from "@/components/ui/switch"
import { useCategories, useUpdateCategory } from "@/hooks/use-categories"
import { categoryUpdateSchema, type CategoryUpdate } from "@/services/category.service"
import type { Category } from "@/types"

function EditCategoryDialog({ category, onClose }: { category: Category; onClose: () => void }) {
  const update = useUpdateCategory()
  const form = useForm<CategoryUpdate>({
    resolver: zodResolver(categoryUpdateSchema),
    defaultValues: { label: category.label, description: category.description, isActive: category.isActive },
  })
  const { errors } = form.formState

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit category</DialogTitle>
          <DialogDescription>Shown on the homepage and in search filters.</DialogDescription>
        </DialogHeader>
        <form
          id="category-form"
          noValidate
          onSubmit={form.handleSubmit((values) => update.mutate({ id: category.id, values }, { onSuccess: onClose }))}
        >
          <FieldGroup>
            <TextField id="category-label" label="Label" error={errors.label?.message} {...form.register("label")} />
            <TextareaField id="category-description" label="Description" rows={3} error={errors.description?.message} {...form.register("description")} />
          </FieldGroup>
        </form>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={update.isPending}>
            Cancel
          </Button>
          <Button type="submit" form="category-form" disabled={update.isPending}>
            {update.isPending && <Loader2 className="animate-spin" aria-hidden="true" />}
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default function AdminCategoriesPage() {
  const categories = useCategories(false)
  const update = useUpdateCategory()
  const [editing, setEditing] = useState<Category | null>(null)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Categories"
        description="Inactive categories are hidden from the homepage and the search filters."
      />
      {categories.isPending ? (
        <TableSkeleton rows={5} />
      ) : categories.isError ? (
        <ErrorState title="Couldn't load categories" error={categories.error} onRetry={() => categories.refetch()} />
      ) : categories.data.length === 0 ? (
        <EmptyState icon={Tags} title="No categories" />
      ) : (
        <ul className="divide-y rounded-xl border">
          {categories.data.map((category) => {
            const Icon = CATEGORY_ICONS[category.id]
            const switchId = `category-active-${category.id}`
            return (
              <li key={category.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 font-medium">
                    {category.label}
                    {!category.isActive && <Badge variant="secondary">Hidden</Badge>}
                  </p>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </div>
                <div className="flex items-center gap-4">
                  <label htmlFor={switchId} className="flex items-center gap-2 text-sm">
                    <Switch
                      id={switchId}
                      aria-label={`Show ${category.label} on the website`}
                      checked={category.isActive}
                      disabled={update.isPending}
                      onCheckedChange={(checked) =>
                        update.mutate({
                          id: category.id,
                          values: { label: category.label, description: category.description, isActive: checked },
                        })
                      }
                    />
                    Active
                  </label>
                  <Button variant="outline" size="sm" onClick={() => setEditing(category)}>
                    <Pencil aria-hidden="true" />
                    Edit
                  </Button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
      {editing && <EditCategoryDialog category={editing} onClose={() => setEditing(null)} />}
    </div>
  )
}
