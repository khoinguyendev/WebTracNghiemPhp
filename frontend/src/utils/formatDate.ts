export function formatDate(iso: string) {
    try {
      const d = new Date(iso);
      return d.toLocaleString();
    } catch {
      return iso;
    }
  }
  
  export function formatDateAmerica(dateString:string) {
  const date = new Date(dateString);
  const year = String(date.getFullYear()); // Lấy 2 chữ số cuối
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
