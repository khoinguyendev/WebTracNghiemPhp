import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { getMe } from "@/api/auth"; // hàm gọi API lấy profile

const ProtectedRoute = () => {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setAuthenticated(false);
      setLoading(false);
      return;
    }

    async function checkUser() {
      try {
        const user= await getMe(); // gọi API check token
        if(user.role=="user")
          setAuthenticated(false);
        else setAuthenticated(true);
      } catch (err) {
        localStorage.removeItem("token");
        console.error("❌ Token không hợp lệ:", err);
        setAuthenticated(false);
      } finally {
        setLoading(false);
      }
    }

    checkUser();
  }, []);

  if (loading) {
    return <div className="p-4 text-center">Đang kiểm tra phiên đăng nhập...</div>;
  }

  return authenticated ? <Outlet /> : <Navigate to="/admin/login" replace />;
};

export default ProtectedRoute;
