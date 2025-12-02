import type { User } from "@/types/user";
import Button from "../ui/button";
import * as XLSX from "xlsx";

interface ExportExcelProps {
  candidates: User[];
}

const ExportExcel = ({ candidates }: ExportExcelProps) => {
  const handleExport = () => {
    if (!candidates || candidates.length === 0) return alert("Không có dữ liệu!");

    // Chuẩn hoá dữ liệu trước khi export
    const excelData = candidates.map((item) => ({
      "Mã định danh": item.identifier,
      "Tên": item.name,
      "Ngày sinh": formatDate(item.birth_date),
      "Mã Đề": item.exam_id,
      "Điểm": item.score,
    }));

    // Tạo worksheet
    const worksheet = XLSX.utils.json_to_sheet(excelData, {
      header: ["Mã định danh", "Tên", "Ngày sinh", "Mã Đề", "Điểm"],
      skipHeader: false,
    });

    // Auto width mỗi cột
    const columnWidths = [
      { wch: 15 },
      { wch: 20 },
      { wch: 12 },
      { wch: 10 },
      { wch: 8 },
    ];
    worksheet["!cols"] = columnWidths;

    // Tạo workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Danh sách");

    // Xuất file
    XLSX.writeFile(workbook, "danh-sach-thi.xlsx");
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("vi-VN"); // 11/05/2004
  };

  return (
    <Button
      className="cursor-pointer"
      variant="destructive"
      onClick={handleExport}
    >
      Xuất Excel
    </Button>
  );
};

export default ExportExcel;
