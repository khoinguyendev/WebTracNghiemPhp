import QuestionChoice from "@/components/question/QuestionChoice";
import type { Question } from "@/types/question";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AddQuestion from "@/components/modal/AddQuestionModal";
import AddQuestionGroupModal from "@/components/modal/AddQuestionGroupModal";
import { getQuestionsByExam } from "@/api/question";

const QuestionList = () => {
  const { id } = useParams()
  const [questions, setQuestions] = useState<Question[]>([]);
  const [query, setQuery] = useState("");



  const [loading, setLoading] = useState(true);
  // fetch API
  useEffect(() => {
    async function fetchQuestions() {
      try {
        const res = await getQuestionsByExam(Number(id),{order:"orderIndex",direction:"ASC"});
        setQuestions(res);
      } catch (err) {
        console.error("Error fetching questions:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchQuestions();
  }, []);
  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim().toLowerCase();
    if (!q) return;
    const found = questions.find((item) => item.content.toLowerCase().includes(q));
    if (found) {
      const el = document.getElementById(`question-${found.id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('ring-2', 'ring-blue-400');
        window.setTimeout(() => {
          el.classList.remove('ring-2', 'ring-blue-400');
        }, 1600);
      }
    }
  }
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3 sticky top-16 z-20 px-1 py-3" style={{ backgroundColor: "rgb(var(--color-card))", borderBottom: "1px solid rgb(var(--color-border))" }}>
        <h2 className="text-xl font-semibold">Questions</h2>
        <form onSubmit={handleSearch} className="flex items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search content..."
            className="h-10 w-56 rounded-md px-3 text-sm"
            style={{ backgroundColor: "rgb(var(--color-muted))", border: "1px solid rgb(var(--color-border))" }}
          />
          <button type="submit" className="h-10 rounded-md bg-blue-600 px-4 text-sm text-white hover:bg-blue-700">Search</button>
        </form>
        <div className="flex gap-2">
        <AddQuestionGroupModal examId={id} setQuestions={setQuestions}/>
        <AddQuestion examId={id} setQuestions={setQuestions}/>
        </div>
      </div>
      {loading ? <div className="px-4 py-6 text-center" >Loading...</div>
        : (
          questions && questions.length > 0 ?
            questions.map(question => (
              <div key={question.id} id={`question-${question.id}`}>
                <QuestionChoice question={question} />
              </div>
            ))
            : <div className="px-4 py-6 text-center muted" >No questions yet. Click Add Question to create one.</div>
        )}
    </div>
  )
}

export default QuestionList
