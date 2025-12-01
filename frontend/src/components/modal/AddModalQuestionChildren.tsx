import type { ContentType, CreateAnswer, CreateQuestion } from "@/types/question"
import { useMemo, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import Button from "../ui/button";
import { Plus, Trash2, X } from "lucide-react";

type Props = {
    parentQuestion: CreateQuestion;
    setQuestionParent: React.Dispatch<React.SetStateAction<CreateQuestion>>
}

const AddModalQuestionChildren = ({ parentQuestion, setQuestionParent }: Props) => {
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState<CreateQuestion>({ examId: parentQuestion.examId, content: "", description: "", type: parentQuestion.type, orderIndex: 0, contentType: parentQuestion.contentType, answers: [] });
    const supportsAnswers = useMemo(() => ["multiple_choice", "multi_answer", "matching"].includes(parentQuestion.type), [parentQuestion.type]);
    const fillAnswers = parentQuestion.type === "fill_blank";
    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setQuestionParent((pre) => ({
            ...pre,
            children: [...(pre.children ?? []), form]
        }))
        setForm({
            examId: parentQuestion.examId,
            content: "",
            description: "",
            type: parentQuestion.type,
            orderIndex: 0,
            contentType: parentQuestion.contentType,
            answers: []
        })
        setOpen(false);
    }
    const handleSubmitForm = () => {
        setQuestionParent((pre) => ({
            ...pre,
            children: [...(pre.children ?? []), form]
        }))
        setForm({
            examId: parentQuestion.examId,
            content: "",
            description: "",
            type: parentQuestion.type,
            orderIndex: 0,
            contentType:
                parentQuestion.contentType,
            answers: []
        })
        setOpen(false);
    }
    function addAnswer() {
        setForm((prev) => ({
            ...prev,
            answers: [...(prev.answers ?? []), { content: "", isCorrect: false }],
        }));
    }
    function addAnswerFillBank(content: string) {
        const a = {
            content: content, isCorrect: true
        }
        setForm((prev) => ({
            ...prev,
            answers: [a],
        }))
    }
    function updateAnswer(index: number, value: CreateAnswer) {
        setForm((prev) => ({
            ...prev,
            answers: (prev.answers ?? []).map((a, i) => (i === index ? value : a)),
        }));
    }


    function removeAnswer(index: number) {
        setForm((prev) => ({
            ...prev,
            answers: (prev.answers ?? []).filter((_, i) => i !== index),
        }));
    }
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button><Plus className="size-4" /> Thêm câu hỏi con</Button>
            </DialogTrigger>
            <DialogContent aria-label="Confirm action" className="max-h-[90vh] overflow-y-auto">
                <DialogTitle />
                <DialogDescription className="sr-only">...</DialogDescription>
                <DialogHeader title="Thêm câu hỏi con" description="Fill question details and answers if applicable." />
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="text-sm font-medium">Nội dung câu hỏi</label>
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

                    {supportsAnswers && (
                        <div>
                            <div className="flex items-center justify-between">
                                <div className="text-sm font-medium">Answers</div>
                                <Button type="button" variant="secondary" onClick={addAnswer}><Plus className="size-4" /> Add answer</Button>
                            </div>
                            <div className="mt-2 space-y-2">
                                {form.answers?.length === 0 && (
                                    <div className="muted text-sm">No answers yet. Click Add answer.</div>
                                )}
                                {form.answers?.map((a, idx) => (
                                    <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                                        <input
                                            value={a.content}
                                            onChange={(e) => updateAnswer(idx, { ...a, content: e.target.value })}
                                            placeholder="Answer content"
                                            className="col-span-6 h-10 rounded-md px-3 text-sm"
                                            style={{ backgroundColor: "rgb(var(--color-muted))", border: "1px solid rgb(var(--color-border))" }}
                                        />

                                        {(form.type === "multiple_choice" || form.type === "multi_answer") && (
                                            <label className="col-span-2 flex items-center gap-2 text-sm">
                                                <input
                                                    type="checkbox"
                                                    checked={!!a.isCorrect}
                                                    onChange={(e) => updateAnswer(idx, { ...a, isCorrect: e.target.checked })}
                                                />
                                                Correct
                                            </label>
                                        )}
                                        <button type="button" onClick={() => removeAnswer(idx)} className="col-span-1 flex items-center justify-center h-10 rounded-md hover:bg-gray-100">
                                            <Trash2 className="size-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    {fillAnswers && (

                        <input
                            value={form.answers?.[0]?.content || ""}
                            onChange={(e) => addAnswerFillBank(e.target.value)}
                            placeholder="Answer content"
                            className="col-span-6 h-10 rounded-md px-3 text-sm"
                            style={{ backgroundColor: "rgb(var(--color-muted))", border: "1px solid rgb(var(--color-border))" }}
                        />
                    )}
                    <div className="flex items-center justify-end gap-2">
                        <Button type="button" variant="secondary" onClick={() => setOpen(false)}><X className="size-4" /> Cancel</Button>
                        <Button type="button" onClick={() => handleSubmitForm()}> Save</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>

    )
}

export default AddModalQuestionChildren
