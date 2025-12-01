import { useEffect, useMemo, useState } from "react";
import { Eye, Pencil, Trash2 } from "lucide-react";
import Button from "../../components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTrigger } from "../../components/ui/dialog";
import { toast } from "sonner";
import type { Topic } from "@/types/topic";
import { formatDate } from "@/utils/formatDate";
import { DialogTitle } from "@radix-ui/react-dialog";
import { Link } from "react-router-dom";
import { addExam, deleteExam, editExam, getExams } from "@/api/exam";
const size=20;
export default function TablesPage() {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editTopic, setEditTopic] = useState<Topic | null>(null);
  const [deleteTopic, setDeleteTopic] = useState<Topic | null>(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const columns = useMemo(() => ["id", "title", "description", "createdAt", "updatedAt", "actions"] as const, []);

  // fetch API
  useEffect(() => {
    async function fetchTopics() {
      try {
        const res = await getExams({page,size});
        console.log("Fetched topics:", res);
        setTopics(res.data);
        setTotal(res.last_page);
      } catch (err) {
        console.error("Error fetching topics:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchTopics();
  }, [page]);

  // ADD
  async function handleAddTopic(newTopic: Pick<Topic, "title" | "description">) {
    try {
      const topic = await addExam(newTopic);
      setTopics((prev) => [topic, ...prev]);
      setIsAddOpen(false);
      toast.success("✅ Thêm Topic thành công!");
    } catch (error) {
      console.error("Error adding topic:", error);
      toast.error("❌ Có lỗi xảy ra khi thêm Topic!");
    }
  }

  // EDIT
  async function handleEditTopic(updated: Pick<Topic, "title" | "description">) {
    if (!editTopic) return;
    try {
      const exam = await editExam(editTopic.id,updated);
      setTopics((prev) =>
        prev.map((t) => (t.id === editTopic.id ? exam : t))
      );
      setIsEditOpen(false);
      setEditTopic(null);
      toast.success("✅ Sửa Topic thành công!");
    } catch (error) {
      console.error("Error editing topic:", error);
      toast.error("❌ Có lỗi xảy ra khi sửa Topic!");
    }
  }
  //Delete 
  async function handleDelete() {
    if (!deleteTopic) return;
    try {
      await deleteExam(deleteTopic.id)
      setTopics((prev) =>
        prev.filter((t) => (t.id !== deleteTopic.id))
      );
      setIsDeleteOpen(false);
      setDeleteTopic(null);
      toast.success("✅ Xóa Topic thành công!");
    } catch (error) {
      console.error("Error editing topic:", error);
      toast.error("❌ Có lỗi xảy ra khi xóa Topic!");
    }
  }
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Topics</h2>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button>Add Topic</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogTitle />
            <DialogDescription/>
            <DialogHeader title="Add Topic" description="Enter title and description." />
            <AddTopicForm onSubmit={handleAddTopic} onCancel={() => setIsAddOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="card overflow-auto">
        <table className="w-full text-sm">
          <thead style={{ backgroundColor: "rgb(var(--color-muted))" }}>
            <tr>
              {columns.map((c) => (
                <th key={c} className="text-left px-4 py-3 capitalize">{c}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td className="px-4 py-6 text-center" colSpan={columns.length}>Loading...</td>
              </tr>
            ) : topics.length > 0 ? (
              topics.map((t) => (
                <tr key={t.id} className="border-t" style={{ borderColor: "rgb(var(--color-border))" }}>
                  <td className="px-4 py-3">{t.id}</td>
                  <td className="px-4 py-3">{t.title}</td>
                  <td className="px-4 py-3">{t.description}</td>
                  <td className="px-4 py-3">{formatDate(t.created_at)}</td>
                  <td className="px-4 py-3">{formatDate(t.updated_at)}</td>
                  <td className="px-4 py-3 flex gap-2">
                    <Button
                      variant="ghost"
                      title="View question"
                    >
                      <Link to={`${t.id}/questions`} title="View Questions">
                        <Eye className="h-4 w-4" />
                      </Link>
                    </Button>

                    <Button

                      variant="ghost"
                      title="Edit"
                      onClick={() => {
                        setEditTopic(t);
                        setIsEditOpen(true);
                      }}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="destructive" title="Delete" onClick={() => {
                      setDeleteTopic(t);
                      setIsDeleteOpen(true);
                    }}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="px-4 py-6 text-center muted" colSpan={columns.length}>No topics yet. Click Add Topic to create one.</td>
              </tr>
            )}
          </tbody>
        </table>
       
      </div>
      {total > 0 && (
        <div className="flex justify-center items-center gap-2 mt-6">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-1 border rounded-md text-sm disabled:opacity-50 hover:bg-gray-100"
          >
            Trước
          </button>
          <span className="text-sm text-gray-600">
            Trang {page} / {total || 1}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(total, p + 1))}
            disabled={page === total}
            className="px-3 py-1 border rounded-md text-sm disabled:opacity-50 hover:bg-gray-100"
          >
            Sau
          </button>
        </div>
      )}
      {/* EDIT DIALOG */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent>
          <DialogHeader title="Edit Topic" description="Update title and description." />
          <DialogDescription/>

          <DialogTitle />
          {editTopic && (
            <AddTopicForm
              initialValues={editTopic}
              onSubmit={handleEditTopic}
              onCancel={() => {
                setIsEditOpen(false);
                setEditTopic(null);
              }}
            />
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>

        <DialogContent>
          <DialogTitle />
          <DialogDescription/>
          <DialogHeader
            title="Xác nhận xóa"
            description={`Bạn có chắc chắn muốn xóa đề "${deleteTopic?.title}" không?`}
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
  );
}



function AddTopicForm({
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
    onSubmit({ title: title.trim(), description: description.trim() ? description.trim() : null });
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
          style={{ backgroundColor: "rgb(var(--color-muted))", border: "1px solid rgb(var(--color-border))" }}
        />
      </div>
      <div>
        <label className="text-sm font-medium">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="mt-1 w-full min-h-24 rounded-md px-3 py-2 text-sm"
          placeholder="Enter description"
          style={{ backgroundColor: "rgb(var(--color-muted))", border: "1px solid rgb(var(--color-border))" }}
        />
      </div>
      <div className="flex items-center justify-end gap-2">
        <Button type="button" variant="destructive" onClick={onCancel}>Cancel</Button>
        <Button type="submit" variant="default">Save</Button>
      </div>
    </form>
  );
}

