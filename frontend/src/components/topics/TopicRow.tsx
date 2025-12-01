import { Eye, Pencil } from "lucide-react";
import Button from "@/components/ui/button";
import type { Topic } from "@/types/topic";
import { formatDate } from "@/utils/formatDate";
import DeleteTopicDialog from "./DeleteTopicDialog";

export function TopicRow({
    t,
    onEdit,
    onDelete,
}: {
    t: Topic;
    onEdit: (t: Topic) => void;
    onDelete: (id: number) => void;
}) {
    return (
        <tr
            key={t.id}
            className="border-t"
            style={{ borderColor: "rgb(var(--color-border))" }}
        >
            <td className="px-4 py-3">{t.id}</td>
            <td className="px-4 py-3">{t.title}</td>
            <td className="px-4 py-3">{t.description}</td>
            <td className="px-4 py-3">{formatDate(t.createdAt)}</td>
            <td className="px-4 py-3">{formatDate(t.updatedAt)}</td>
            <td className="px-4 py-3 flex gap-2">
                <Button variant="ghost" title="View Questions">
                    <Eye className="h-4 w-4" />
                </Button>
                <Button variant="ghost" title="Edit" onClick={() => onEdit(t)}>
                    <Pencil className="h-4 w-4" />
                </Button>
                <DeleteTopicDialog
                    item={t}
                    onDeleted={onDelete}
                    url="jj"
                />
            </td>
        </tr>
    );
}
