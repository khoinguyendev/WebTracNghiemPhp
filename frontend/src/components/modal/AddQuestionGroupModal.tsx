import type { ContentType, CreateQuestion, Question, QuestionType } from "@/types/question"
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Plus, X } from "lucide-react";
import Button from "../ui/button";
import AddModalQuestionChildren from "./AddModalQuestionChildren";
import { toast } from "sonner";
import { addQuestion } from "@/api/question";

type Props = {
    examId: string | undefined,
    setQuestions: React.Dispatch<React.SetStateAction<Question[]>>
}
const AddQuestionGroupModal = ({ examId, setQuestions }: Props) => {
    const [submitting, setSubmitting] = useState(false);
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState<CreateQuestion>({ examId: Number(examId), content: "", description: "", type: "multiple_choice", orderIndex: 0, contentType: "docx", answers: [] });

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!examId) return;
        setSubmitting(true);
        try {
            const replaceType = form.children?.map((i) => ({
                ...i,
                type: form.type
            }))
            form.children = replaceType;
            const question = await addQuestion(form);
            if (question) {
                setQuestions((prev) => [question, ...prev]);
            }
            setOpen(false);
            setForm({ examId: Number(examId), content: "", description: "", type: "multiple_choice", orderIndex: 0, contentType: "docx", answers: [] });
            toast.success("✅ Thêm câu hỏi thành công!");

        } catch (err) {
            console.error("Error creating question", err);
            toast.error("❌ Có lỗi xảy ra khi thêm câu hỏi!");

        } finally {
            setSubmitting(false);
        }
    }
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button><Plus className="size-4" /> Thêm nhóm câu hỏi</Button>
            </DialogTrigger>
            <DialogContent aria-label="Confirm action" className="max-h-[90vh] overflow-y-auto">
                <DialogTitle />
                <DialogDescription className="sr-only">...</DialogDescription>
                <DialogHeader title="Thêm nhóm câu hỏi" description="" />
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="text-sm font-medium">Nội dung câu hỏi (text hoặc link)</label>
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
                        <label className="text-sm font-medium">Loại câu hỏi</label>
                        <select
                            value={form.contentType}
                            onChange={(e) => setForm({ ...form, contentType: e.target.value as ContentType })}
                            className="mt-1 w-full h-10 rounded-md px-3 text-sm"
                            style={{ backgroundColor: "rgb(var(--color-muted))", border: "1px solid rgb(var(--color-border))" }}
                        >
                            <option value="docx">Docx</option>
                            <option value="image">Image</option>
                            <option value="mp3">Mp3</option>
                        </select>
                    </div>
                    <div>
                        <label className="text-sm font-medium">Mô tả</label>
                        <textarea
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                            className="mt-1 w-full min-h-20 rounded-md px-3 py-2 text-sm"
                            placeholder="Optional description"
                            style={{ backgroundColor: "rgb(var(--color-muted))", border: "1px solid rgb(var(--color-border))" }}
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium">Vị trí hiển thị trong đề</label>
                        <input
                            type="number"
                            value={form.orderIndex}
                            onChange={(e) => setForm({ ...form, orderIndex: Number(e.target.value) })}
                            className="mt-1 w-full rounded-md px-3 py-2 text-sm"
                            style={{ backgroundColor: "rgb(var(--color-muted))", border: "1px solid rgb(var(--color-border))" }}
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium">Loại câu hỏi</label>
                        <select
                            value={form.type}
                            onChange={(e) => setForm({ ...form, type: e.target.value as QuestionType, answers: [] })}
                            className="mt-1 w-full h-10 rounded-md px-3 text-sm"
                            style={{ backgroundColor: "rgb(var(--color-muted))", border: "1px solid rgb(var(--color-border))" }}
                        >
                            <option value="multiple_choice">Chọn đáp án</option>
                            <option value="fill_blank">Điền vào chỗ trống</option>
                        </select>
                    </div>
                    {form.children && <div>                        <label className="text-sm font-medium">Câu hỏi con</label>
                    </div>}
                    {form.children && form.children.map((q, index) => {
                        if (form.type == "fill_blank")
                            return <div key={`${index}-${q.content}`}>
                                <input
                                    value={q.content}
                                    readOnly
                                    placeholder="Answer content"
                                    className="w-full h-10 rounded-md px-3 text-sm"
                                    style={{ backgroundColor: "rgb(var(--color-muted))", border: "1px solid rgb(var(--color-border))" }}
                                />
                            </div>
                    })}
                    <div className="flex items-center justify-end gap-2">
                        <AddModalQuestionChildren parentQuestion={form} setQuestionParent={setForm} />
                        <Button type="button" variant="secondary" onClick={() => setOpen(false)}><X className="size-4" /> Hủy</Button>
                        <Button type="submit" disabled={submitting}>{submitting ? "Saving..." : "Lưu"}</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>

    )
}

export default AddQuestionGroupModal


