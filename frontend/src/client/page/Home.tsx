import type { Topic } from "@/types/topic";
import axios from "axios";
import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import { Link } from "react-router-dom";

const size = 10;

const Home = () => {
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    async function fetchTopics() {
      setLoading(true);
      try {
        const res = await axios.get(
          `http://localhost:8000/api/exams?page=${page}&size=${size}&search=${query}`
        );
        setTopics(res.data.data);
        setTotal(res.data.last_page);
      } catch (err) {
        console.error("Error fetching topics:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchTopics();
  }, [page, query]);

  const totalPages = Math.ceil(total / size);

  const handleSearch = () => {
    setPage(1);
    setQuery(search);
  };

  const handleClear = () => {
    setSearch("");
    setQuery("");
    setPage(1);
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      {/* Thanh search (ẩn khi không có dữ liệu) */}

      <div className="flex items-center gap-2 mb-6">
        <input
          type="text"
          placeholder="Tìm kiếm đề thi..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
        {search && (
          <button
            onClick={handleClear}
            className="p-2 rounded-md bg-gray-200 hover:bg-gray-300"
          >
            <X className="w-4 h-4 text-gray-600" />
          </button>
        )}
        <button
          onClick={handleSearch}
          className="p-2 rounded-md bg-blue-500 text-white hover:bg-blue-600"
        >
          <Search className="w-4 h-4" />
        </button>
      </div>


      {/* Danh sách đề */}
      <div className="bg-white shadow rounded-lg divide-y">
        {loading ? (
          <p className="p-4 text-gray-500">Đang tải...</p>
        ) : topics.length === 0 ? (
          <p className="p-4 text-gray-500 text-center">
            Không tìm thấy đề nào.
          </p>
        ) : (
          topics.map((topic, idx) => (
            <div
              key={topic.id}
              className="p-4 flex items-center justify-between hover:bg-gray-50 transition"
            >
              <p className="text-gray-700 font-medium">
                {idx + 1 + (page - 1) * size}. {topic.title} {topic.description && " - " + topic.description}
              </p>
              <Link to={`exam/${topic.id}`} className="flex items-center gap-3 rounded-md border px-3 py-2 text-sm border-green-300 bg-green-50 text-green-600"
              >Làm bài</Link>
            </div>
          ))
        )}
      </div>

      {/* Phân trang */}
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
            Trang {page} / {totalPages || 1}
          </span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-3 py-1 border rounded-md text-sm disabled:opacity-50 hover:bg-gray-100"
          >
            Sau
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;
