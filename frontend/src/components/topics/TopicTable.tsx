import type { Topic } from "@/types/topic";
import { TopicRow } from "./TopicRow";

export function TopicTable({
  topics,
  loading,
  onEdit,
  onDelete,
}: {
  topics: Topic[];
  loading: boolean;
  onEdit: (t: Topic) => void;
  onDelete: (id: number) => void;
}) {
  const columns = ["id", "title", "description", "createdAt", "updatedAt", "actions"] as const;

  return (
    <div className="card overflow-auto">
      <table className="w-full text-sm">
        <thead style={{ backgroundColor: "rgb(var(--color-muted))" }}>
          <tr>
            {columns.map((c) => (
              <th key={c} className="text-left px-4 py-3 capitalize">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td className="px-4 py-6 text-center" colSpan={columns.length}>
                Loading...
              </td>
            </tr>
          ) : topics.length > 0 ? (
            topics.map((t) => (
              <TopicRow key={t.id} t={t} onEdit={onEdit} onDelete={onDelete} />
            ))
          ) : (
            <tr>
              <td className="px-4 py-6 text-center muted" colSpan={columns.length}>
                No topics yet. Click Add Topic to create one.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
