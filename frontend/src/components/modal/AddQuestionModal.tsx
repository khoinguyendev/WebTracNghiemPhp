import React, { useMemo, useState } from "react";
import Button from "../ui/button"
import { Plus, Trash2, X } from "lucide-react";
import type { Answer } from "@/types/answer";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DialogDescription } from "@radix-ui/react-dialog";
import type { ContentType, CreateQuestion, Question, QuestionType } from "@/types/question";
import { toast } from "sonner";
import { addQuestion } from "@/api/question";

type Props = {
  examId: string | undefined,
  setQuestions: React.Dispatch<React.SetStateAction<Question[]>>
}
const AddQuestion = React.memo(({ examId, setQuestions }: Props) => {
  const [submitting, setSubmitting] = useState(false);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<CreateQuestion>({examId:Number(examId), content: "", description: "", type: "multiple_choice", orderIndex: 0,contentType:"docx", answers: [] });
  const supportsAnswers = useMemo(() => ["multiple_choice", "multi_answer", "matching"].includes(form.type), [form.type]);
  const fillAnswers = form.type === "fill_blank";
  function addAnswer() {
    setForm((prev) => ({
      ...prev,
      answers: [...(prev.answers ?? []), { content: "", isCorrect: false }],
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
  function updateAnswer(index: number, value: Pick<Answer, "content" | "isCorrect" >) {
    console.log(form);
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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!examId) return;
    setSubmitting(true);
    try {
     
      const question = await addQuestion(form);
      if (question) {
        setQuestions((prev) => [question, ...prev]);
      }
      setOpen(false);
      setForm({examId:Number(examId), content: "", description: "", type: "multiple_choice", orderIndex: 0,contentType:"docx", answers: [] });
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
        <Button><Plus className="size-4" /> Thêm câu hỏi</Button>
      </DialogTrigger>
      <DialogContent aria-label="Confirm action" className="max-h-[90vh] overflow-y-auto">
        <DialogTitle />
        <DialogDescription className="sr-only">...</DialogDescription>
        <DialogHeader title="Thêm câu hỏi" description="" />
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
              onChange={(e) => setForm({ ...form, contentType:e.target.value as ContentType})}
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
            <label className="text-sm font-medium">Vị trí xuất hiện trong đề</label>
            <input
              type="number"
              value={form.orderIndex}
              onChange={(e) => setForm({ ...form, orderIndex: Number(e.target.value) })}
              className="mt-1 w-full rounded-md px-3 py-2 text-sm"
              style={{ backgroundColor: "rgb(var(--color-muted))", border: "1px solid rgb(var(--color-border))" }}
            />
          </div>
          <div>
            <label className="text-sm font-medium">Type</label>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value as QuestionType, answers: [] })}
              className="mt-1 w-full h-10 rounded-md px-3 text-sm"
              style={{ backgroundColor: "rgb(var(--color-muted))", border: "1px solid rgb(var(--color-border))" }}
            >
              <option value="multiple_choice">Chọn câu đúng</option>
              <option value="fill_blank">Điền vào chỗ trống</option>
            </select>
          </div>

          {supportsAnswers && (
            <div>
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium">Câu trả lời;</div>
                <Button type="button" variant="secondary" onClick={addAnswer}><Plus className="size-4" /> Add answer</Button>
              </div>
              <div className="mt-2 space-y-2">
                {form?.answers?.length === 0 && (
                  <div className="muted text-sm">No answers yet. Click Add answer.</div>
                )}
                {form?.answers?.map((a, idx) => (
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
              value={form.answers?.[0]?.content||""}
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
})

export default AddQuestion



