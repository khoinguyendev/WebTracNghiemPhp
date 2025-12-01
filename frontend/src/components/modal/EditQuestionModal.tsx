import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";
import Button from "../ui/button";
import { X } from "lucide-react";
import type { Question } from "@/types/question";
import { toast } from "sonner";
import { editQuestion } from "@/api/question";
type Props = {
    question: Question,
    setQuestion: React.Dispatch<React.SetStateAction<Question>>

}
const EditQuestionModal = ({ question, setQuestion }: Props) => {
    const [submitting, setSubmitting] = useState(false);
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState<{
        content: string;
        description: string;
        orderIndex: number
    }>({ content: question.content, description: question.description || "", orderIndex: question.orderIndex || 0 });


    async function handleEditQuestion(updated: Pick<Question, "content" | "description"|"orderIndex">) {
        setSubmitting(true);
        try {
            await editQuestion(question.id,updated);
            setQuestion((pre) => ({
                ...pre,
                content: updated.content,
                description: updated.description,
                orderIndex:updated.orderIndex
            }))
            setOpen(false);
            toast.success("✅ Sửa câu hỏi thành công!");
        } catch (error) {
            console.error("Error editing topic:", error);
            toast.error("❌ Có lỗi xảy ra khi sửa câu hỏi!");
        } finally {
            setSubmitting(false)
        }
    }
    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        handleEditQuestion(form);
    }
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="warning">Edit question</Button>
            </DialogTrigger>
            <DialogContent aria-label="Confirm action" className="max-h-[90vh] overflow-y-auto">
                <DialogTitle />
                <DialogDescription className="sr-only">...</DialogDescription>
                <DialogHeader title="Edit Question" description="Fill question details and answers if applicable." />
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="text-sm font-medium">Content</label>
                        <textarea
                            required
                            value={form.content}
                            onChange={(e) => setForm({ ...form, content: e.target.value })}
                            className="mt-1 w-full min-h-24 rounded-md px-3 py-2 text-sm"
                            placeholder="Enter question content"
                            style={{ backgroundColor: "rgb(var(--color-muted))", border: "1px solid rgb(var(--color-border))" }}
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium">Description</label>
                        <textarea
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                            className="mt-1 w-full min-h-20 rounded-md px-3 py-2 text-sm"
                            placeholder="Optional description"
                            style={{ backgroundColor: "rgb(var(--color-muted))", border: "1px solid rgb(var(--color-border))" }}
                        />
                    </div>

                    <div>
                        <label className="text-sm font-medium">Position</label>
                        <input
                            type="number"
                            value={form.orderIndex}
                            onChange={(e) => setForm({ ...form, orderIndex: Number(e.target.value) })}
                            className="mt-1 w-full rounded-md px-3 py-2 text-sm"
                            style={{ backgroundColor: "rgb(var(--color-muted))", border: "1px solid rgb(var(--color-border))" }}
                        />
                    </div>


                    <div className="flex items-center justify-end gap-2">
                        <Button type="button" variant="secondary" onClick={() => setOpen(false)}><X className="size-4" /> Cancel</Button>
                        <Button type="submit" disabled={submitting}>{submitting ? "Saving..." : "Save"}</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default EditQuestionModal