import { Navigate, Route, Routes } from "react-router-dom";
import AdminLayout from "./admin/AdminLayout";
import TakeTestManager from "./admin/TakeTestManager";
import TablesPage from "./admin/tables/Exam";
import ClientLayout from "./client/layout/ClientLayout";
import ExamView from "./client/page/ExamView";
import Question from "./admin/tables/Question";
import Home from "./client/page/Home";
import Login from "./admin/page/Login";
import ProtectedRoute from "./components/admin/ProtectedRoute";
import RoomsPage from "./admin/tables/Room";
import RoomUsers from "./admin/tables/RoomUsers";
import ExamRoom from "./client/page/ExamRoom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/client" replace />} />
      <Route path="/exam-room" element={<ExamRoom />} />

      {/* Admin Routes */}
      <Route path="/admin/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route
            index
            element={
              <div className="text-sm text-muted-foreground">
                Welcome to the Admin Dashboard.
              </div>
            }
          />
          <Route path="take-tests" element={<TakeTestManager />} />
          <Route path="exams" element={<TablesPage />} />
          <Route path="rooms" element={<RoomsPage />} />
          <Route path="rooms/:id/rooms-users" element={<RoomUsers />} />
          <Route path="exams/:id/questions" element={<Question />} />
        </Route>
      </Route>

      {/* Client Routes */}
      <Route path="/client" element={<ClientLayout />}>
        <Route index element={<Home />} />
        <Route path="exam/:id" element={<ExamView />} />
      </Route>

      <Route path="*" element={<Navigate to="/client" replace />} />
    </Routes>
  );
}

export default App;
