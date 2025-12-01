import type { Question } from "@/types/question"
import QuestionChoice from "./QuestionChoice"
import { formatType, renderContent } from "../client/QuestionContentType"
import EditQuestionModal from "../modal/EditQuestionModal"
import Button from "../ui/button"
import { Trash2 } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog"
import { useState } from "react"
import { deleteQuestion } from "@/api/question"
import { toast } from "sonner"

type Props = {
  question: Question
}
const ParentQuestionGroupAdmin = ({ question }: Props) => {

  const [q, setQ] = useState(question);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  if (q.id == 0) return;
  async function handleDelete() {
    setLoading(true)
    try {
      await deleteQuestion(q.id)
      setQ({
        ...q,
        id: 0
      });
      setIsDeleteOpen(false);
      toast.success("✅ Đã xóa!");
    } catch (error) {
      console.error("Error editing topic:", error);
      toast.error("❌ Có lỗi xảy ra khi xóa!");
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="card p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm muted">Id câu hỏi: #{question.id} • {formatType(question.type)} • Parent • Vị trí:{question.orderIndex}</div>
          {renderContent(question)}
          {question.description && (
            <div className="mt-1 text-sm muted">{question.description}</div>
          )}
        </div>
        <div className="text-xs muted text-right whitespace-nowrap">

          <div className='flex gap-3'>
            <EditQuestionModal question={q} setQuestion={setQ} />
            <Button variant="destructive" title="Delete" onClick={() => {
              setIsDeleteOpen(true);
            }}>
              <Trash2 className="h-4 w-4" />
            </Button>
            <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>

              <DialogContent>
                <DialogTitle />
                <DialogDescription/>
                <DialogHeader
                  title="Xác nhận xóa"
                  description={`Bạn có chắc chắn muốn xóa không?`}
                />
                <div className="flex justify-end gap-2 mt-4">
                  <Button variant="ghost" onClick={() => setIsDeleteOpen(false)}>
                    Hủy
                  </Button>
                  <Button variant="destructive" onClick={handleDelete} disabled={loading}>
                    {loading ? "Đang xóa..." : "Xóa"}
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>




      {/* Children questions */}
      <div className="mt-6">
        <div className="text-sm font-medium mb-3">Câu hỏi con ({question.children.length})</div>
        <div className="space-y-3 pl-4 border-l-2" style={{ borderColor: 'rgb(var(--color-border))' }}>
          {question.children.map((child) => (
            <QuestionChoice key={child.id} question={child} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ParentQuestionGroupAdmin