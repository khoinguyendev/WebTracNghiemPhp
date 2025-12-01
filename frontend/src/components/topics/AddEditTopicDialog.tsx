import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTrigger,
  } from "@/components/ui/dialog";
  import { AddEditTopicForm } from "./AddEditTopicForm";
  import type { Topic } from "@/types/topic";
  
  export function AddEditTopicDialog({
    open,
    setOpen,
    title,
    description,
    initialValues,
    onSubmit,
  }: {
    open: boolean;
    setOpen: (v: boolean) => void;
    title: string;
    description: string;
    initialValues?: Pick<Topic, "title" | "description">;
    onSubmit: (t: Pick<Topic, "title" | "description">) => void;
  }) {
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild />
        <DialogContent>
          <DialogHeader title={title} description={description} />
          <AddEditTopicForm
            initialValues={initialValues}
            onSubmit={onSubmit}
            onCancel={() => setOpen(false)}
          />
        </DialogContent>
      </Dialog>
    );
  }
  