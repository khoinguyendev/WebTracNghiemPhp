import { Link, Outlet } from "react-router-dom";
import { BookOpen} from "lucide-react";
import RoomModal from "@/components/modal/RoomModal";

export default function ClientLayout() {

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "rgb(var(--color-background))", color: "rgb(var(--color-foreground))" }}>
      {/* Header */}
      <header className="h-16 border-b flex items-center justify-between px-6 sticky top-0 z-30" style={{ backgroundColor: "rgb(var(--color-card))", borderColor: "rgb(var(--color-border))" }}>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <BookOpen className="size-6 text-blue-600" />
            <span className="text-xl font-bold">QuizApp</span>
          </div>
        </div>
        
        {/* <div className="flex items-center gap-4">
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-100"
            >
              <span>Select Exam</span>
              <ChevronDown className="size-4" />
            </button>
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 card border shadow-lg">
                <div className="p-2">
                  <div className="px-3 py-2 text-sm muted">Available Exams</div>
                  <button className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded">Math Quiz</button>
                  <button className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded">Science Test</button>
                  <button className="w-full text-left px-3 py-2 text-sm hover:bg-gray-100 rounded">History Exam</button>
                </div>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <User className="size-5" />
            <span className="text-sm">Student</span>
          </div>
        </div> */}
      </header>

      {/* Navbar */}
      <nav className="h-12 border-b flex items-center px-6 sticky top-16 z-20" style={{ backgroundColor: "rgb(var(--color-card))", borderColor: "rgb(var(--color-border))" }}>
        <div className="flex items-center gap-6">
         
          <Link to={"/"} className="flex items-center gap-2 px-3 py-1 rounded-md hover:bg-gray-100">
            <BookOpen className="size-4" />
            <span className="text-sm">Exams</span>
          </Link>
         <RoomModal/>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 flex">
        <div className="flex-1 p-6">
          <Outlet />
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t flex flex-col items-center justify-center px-6" style={{ backgroundColor: "rgb(var(--color-card))", borderColor: "rgb(var(--color-border))" }}>
        <div className="text-sm muted">
          © 2024 QuizApp. All rights reserved.
        </div>
        <div className="text-sm muted">
          Create By Khôi Nguyên
        </div>
        <div className="text-sm muted">
          Email: Nguyen12012k1@gmail.com
        </div>
      </footer>
    </div>
  );
}
