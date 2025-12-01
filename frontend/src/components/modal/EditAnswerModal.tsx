import {  Plus, Trash2, X } from "lucide-react"
import Button from "../ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog"
import { useState } from "react";
import type { Answer } from "@/types/answer";
import type { Question } from "@/types/question";
import { toast } from "sonner";
import { editAnswer } from "@/api/answer";

type Props = {
    question: Question,
    setQuestion: React.Dispatch<React.SetStateAction<Question>>

}
const EditAnswerModal = ({ question, setQuestion }: Props) => {
    const [submitting, setSubmitting] = useState(false);
    const [open, setOpen] = useState(false);
    const [form, setForm] = useState<{

        answers: Array<Pick<Answer, "content" | "isCorrect" | "matchKey">>;
    }>({ answers: question.answers });
    const supportsAnswers = ["multiple_choice", "multi_answer", "matching"].includes(question.type);
    const fillAnswers = question.type === "fill_blank";
    function addAnswer() {
        setForm((prev) => ({
            ...prev,
            answers: [...prev.answers, { content: "", isCorrect: false, matchKey: null }],
        }));
    }
    function addAnswerFillBank(content: string) {
        const a = {
            content: content, isCorrect: true, matchKey: null
        }
        setForm((prev) => ({
            ...prev,
            answers: [a],
        }))
    }
    function updateAnswer(index: number, value: Pick<Answer, "content" | "isCorrect" | "matchKey">) {
        setForm((prev) => ({
            ...prev,
            answers: prev.answers.map((a, i) => (i === index ? value : a)),
        }));
    }

    function removeAnswer(index: number) {
        setForm((prev) => ({
            ...prev,
            answers: prev.answers.filter((_, i) => i !== index),
        }));
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!question.id) return;
        setSubmitting(true);
        try {
            const payload: any = {
                answers: form.answers
            };
            await editAnswer(question.id,payload)
            setQuestion((pre) => ({
                ...pre,
                answers: payload.answers,
            }))
            setOpen(false);
            toast.success("✅ Sửa câu hỏi thành công!");

        } catch (err) {
            console.error("Error creating question", err);
            toast.error("❌ Có lỗi xảy ra khi sửa câu hỏi!");

        } finally {
            setSubmitting(false);
        }
    }
    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="warning">Edit Answer</Button>
            </DialogTrigger>
            <DialogContent aria-label="Confirm action" className="max-h-[90vh] overflow-y-auto">
                <DialogTitle />
                <DialogDescription className="sr-only">...</DialogDescription>
                <DialogHeader title="Edit Answer" description=" answers if applicable." />
                <form onSubmit={handleSubmit} className="space-y-4">
                    {supportsAnswers && (
                        <div>
                            <div className="flex items-center justify-between">
                                <div className="text-sm font-medium">Answers</div>
                                <Button type="button" variant="secondary" onClick={addAnswer}><Plus className="size-4" /> Add answer</Button>
                            </div>
                            <div className="mt-2 space-y-2">
                                {form.answers.length === 0 && (
                                    <div className="muted text-sm">No answers yet. Click Add answer.</div>
                                )}
                                {form.answers.map((a, idx) => (
                                    <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                                        <input
                                            value={a.content}
                                            onChange={(e) => updateAnswer(idx, { ...a, content: e.target.value })}
                                            placeholder="Answer content"
                                            className="col-span-6 h-10 rounded-md px-3 text-sm"
                                            style={{ backgroundColor: "rgb(var(--color-muted))", border: "1px solid rgb(var(--color-border))" }}
                                        />
                                        {question.type === "matching" && (
                                            <input
                                                value={a.matchKey ?? ""}
                                                onChange={(e) => updateAnswer(idx, { ...a, matchKey: e.target.value })}
                                                placeholder="Match key"
                                                className="col-span-3 h-10 rounded-md px-3 text-sm"
                                                style={{ backgroundColor: "rgb(var(--color-muted))", border: "1px solid rgb(var(--color-border))" }}
                                            />
                                        )}
                                        {(question.type === "multiple_choice" || question.type === "multi_answer") && (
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
                            value={form.answers[0]?.content || ""}
                            onChange={(e) => addAnswerFillBank(e.target.value)}
                            placeholder="Answer content"
                            className="col-span-6 h-10 rounded-md px-3 text-sm"
                            style={{ backgroundColor: "rgb(var(--color-muted))", border: "1px solid rgb(var(--color-border))" }}
                        />
                    )}
                    <div className="flex items-center justify-end gap-2">
                        <Button type="button" variant="secondary" onClick={() => setOpen(false)}><X className="size-4" /> Cancel</Button>
                        <Button type="submit" disabled={submitting}>{submitting ? "Saving..." : "Save"}</Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    )
}

export default EditAnswerModal
