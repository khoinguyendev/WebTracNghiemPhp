import type { Question } from '@/types/question'
import { CheckCircle2, Circle, Trash2 } from 'lucide-react'
import React, { useState } from 'react'
import EditQuestionModal from '../modal/EditQuestionModal'
import EditAnswerModal from '../modal/EditAnswerModal'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog'
import Button from '../ui/button'
import { toast } from 'sonner'
import ParentQuestionGroupAdmin from './ParentQuestionGroupAdmin'
import { renderContent } from '../client/QuestionContentType'
import { deleteQuestion } from '@/api/question'

const QuestionChoice = React.memo(({ question }: { question: Question }) => {
  const [q, setQ] = useState(question);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  if (q.id == 0) return;


  // If this is a parent with children, render the group
  if (q.children && q.children.length > 0) {
    return <ParentQuestionGroupAdmin question={q} />
  }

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
  // Regular standalone question
  return (
    <div className="card p-4">
      <div className="flex items-start justify-between gap-4">
        <div className='max-w-[800px] break-all'>
          <div className="text-sm muted">Id câu hỏi: #{q.id} • Loại: {formatType(q.type)} • Vị trí: {q.orderIndex}</div>
          {renderContent(q)}

          {q.description && (
            <div className="mt-1 text-sm muted">{q.description}</div>
          )}
        </div>
        <div className="text-xs muted text-right whitespace-nowrap">

          <div className='flex gap-3'>
            <EditQuestionModal question={q} setQuestion={setQ} />
            <EditAnswerModal question={q} setQuestion={setQ} />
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

      {q.answers && q.answers.length > 0 && q.type !== 'matching' && (
        <div className="mt-4 space-y-2">
          {q.answers.map((a) => {
            const isCorrect = !!a.isCorrect
            return (
              <div
                key={a.id}
                className={`flex items-center gap-3 rounded-md border px-3 py-2 text-sm ${isCorrect ? 'border-green-300 bg-green-50' : ''}`}
                style={!isCorrect ? { borderColor: 'rgb(var(--color-border))' } : undefined}
              >
                {isCorrect ? (
                  <CheckCircle2 className="size-4 text-green-600" />
                ) : (
                  <Circle className="size-4 muted" />
                )}
                <div className="flex-1">{a.content}</div>
              </div>
            )
          })}
        </div>
      )}

      {/* {q.type === 'matching' && q.answers && q.answers.length > 0 && (
        <MatchingAnswers answers={q.answers} />
      )} */}
    </div>
  )
})

function formatType(t: string) {
  switch (t) {
    case 'multiple_choice':
      return 'Multiple choice'
    case 'multi_answer':
      return 'Multi answer'
    case 'fill_blank':
      return 'Fill in the blank'
    case 'matching':
      return 'Matching'
    default:
      return t
  }
}





// Child question component
// function ChildQuestion({ question }: { question: Question }) {
//   console.log(question)
//   return (
//     <div className="card p-3" style={{ backgroundColor: 'rgb(var(--color-muted))' }}>
//       <div className="flex items-start justify-between gap-4">
//         <div>
//           <div className="text-sm muted">#{question.id} • {formatType(question.type)} • Sub-question</div>
//           <div className="mt-1 text-base font-medium">{question.content} huhu</div>
//           {question.description && (
//             <div className="mt-1 text-sm muted">{question.description}</div>
//           )}
//         </div>
//         <div className="text-xs muted text-right whitespace-nowrap">
//           <div>Created {formatDate(question.createdAt)}</div>
//           <div>Updated {formatDate(question.updatedAt)}</div>
//         </div>
//       </div>

//       {question.answers && question.answers.length > 0 && question.type !== 'matching' && (
//         <div className="mt-3 space-y-2">
//           {question.answers.map((a) => {
//             const isCorrect = !!a.isCorrect
//             return (
//               <div
//                 key={a.id}
//                 className={`flex items-center gap-3 rounded-md border px-3 py-2 text-sm ${isCorrect ? 'border-green-300 bg-green-50' : ''}`}
//                 style={!isCorrect ? { borderColor: 'rgb(var(--color-border))' } : undefined}
//               >
//                 {isCorrect ? (
//                   <CheckCircle2 className="size-4 text-green-600" />
//                 ) : (
//                   <Circle className="size-4 muted" />
//                 )}
//                 <div className="flex-1">{a.content}</div>
//               </div>
//             )
//           })}
//         </div>
//       )}

//       {question.type === 'matching' && question.answers && question.answers.length > 0 && (
//         <MatchingAnswers answers={question.answers} />
//       )}
//     </div>
//   )
// }

export default QuestionChoice

// Matching answers renderer
// type MatchColor = { bg: string; border: string; dot: string };

// function MatchingAnswers({ answers }: { answers: any[] }) {
//   const groups = new Map<string, { left: any[]; right: any[] }>()
//   const order: string[] = []
//   for (const a of answers) {
//     const key = a.matchKey ?? 'unknown'
//     if (!groups.has(key)) {
//       groups.set(key, { left: [], right: [] })
//       order.push(key)
//     }
//     const pos = (a as any).position === 'left' ? 'left' : 'right'
//     groups.get(key)![pos].push(a)
//   }

//   return (
//     <div className="mt-4">
//       <div className="grid grid-cols-2 gap-4">
//         <div className="text-xs muted">Left</div>
//         <div className="text-xs muted">Right</div>
//         {order.map((key, idx) => {
//           const { left, right } = groups.get(key)!
//           const color: MatchColor = pastelForIndex(idx)
//           return (
//             <React.Fragment key={key}>
//               <div className="space-y-2">
//                 {left.length === 0 && <div className="text-xs muted">—</div>}
//                 {left.map((a) => (
//                   <Bubble key={a.id} color={color} content={a.content} />
//                 ))}
//               </div>
//               <div className="space-y-2">
//                 {right.length === 0 && <div className="text-xs muted">—</div>}
//                 {right.map((a) => (
//                   <Bubble key={a.id} color={color} content={a.content} />
//                 ))}
//               </div>
//             </React.Fragment>
//           )
//         })}

//       </div>
//       <div className="mt-2 text-xs muted">Pairs are grouped by matchKey and color-coded.</div>
//     </div>
//   )
// }

// function Bubble({ color, content }: { color: MatchColor; content: string }) {
//   return (
//     <div className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm" style={{ backgroundColor: color.bg, borderColor: color.border }}>
//       <span className="inline-block size-2 rounded-full" style={{ backgroundColor: color.dot }} />
//       <span>{content}</span>
//     </div>
//   )
// }

// function pastelForIndex(i: number): MatchColor {
//   const palette: MatchColor[] = [
//     { bg: '#ECFDF5', border: '#A7F3D0', dot: '#10B981' }, // green
//     { bg: '#EEF2FF', border: '#C7D2FE', dot: '#6366F1' }, // indigo
//     { bg: '#FFF7ED', border: '#FED7AA', dot: '#F97316' }, // orange
//     { bg: '#FEF2F2', border: '#FECACA', dot: '#EF4444' }, // red
//     { bg: '#F5F3FF', border: '#DDD6FE', dot: '#8B5CF6' }, // violet
//     { bg: '#F0FDFA', border: '#99F6E4', dot: '#14B8A6' }, // teal
//   ]
//   return palette[i % palette.length]
// }


