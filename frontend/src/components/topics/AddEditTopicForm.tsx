import { useState } from "react";
import Button from "@/components/ui/button";
import type { Topic } from "@/types/topic";

export function AddEditTopicForm({
  onSubmit,
  onCancel,
  initialValues,
}: {
  onSubmit: (t: Pick<Topic, "title" | "description">) => void;
  onCancel: () => void;
  initialValues?: Pick<Topic, "title" | "description">;
}) {
  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [description, setDescription] = useState(initialValues?.description ?? "");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({
      title: title.trim(),
      description: description.trim() ? description.trim() : null,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-sm font-medium">Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 w-full h-10 rounded-md px-3 text-sm"
          placeholder="Enter title"
          style={{
            backgroundColor: "rgb(var(--color-muted))",
            border: "1px solid rgb(var(--color-border))",
          }}
        />
      </div>
      <div>
        <label className="text-sm font-medium">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="mt-1 w-full min-h-24 rounded-md px-3 py-2 text-sm"
          placeholder="Enter description"
          style={{
            backgroundColor: "rgb(var(--color-muted))",
            border: "1px solid rgb(var(--color-border))",
          }}
        />
      </div>
      <div className="flex items-center justify-end gap-2">
        <Button type="button" variant="destructive" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="default">
          Save
        </Button>
      </div>
    </form>
  );
}
