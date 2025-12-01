import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../components/ui/collapsible";
import Button from "../components/ui/button";
import { Menu, ChevronLeft, LayoutDashboard, FileCheck2, Search, Bell, CircleUserRound, Table2, ChevronDown } from "lucide-react";

export default function AdminLayout() {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();

  return (
    <div className="min-h-screen w-full" style={{ backgroundColor: "rgb(var(--color-background))", color: "rgb(var(--color-foreground))" }}>
      <div className="flex w-full">
        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
          <aside
            className={`h-screen ${isOpen ? "w-64" : "w-16"} sticky top-0 flex flex-col transition-all duration-200`}
            style={{ backgroundColor: "rgb(var(--color-card))", borderRight: "1px solid rgb(var(--color-border))" }}
          >
            <div className="flex items-center justify-between px-4 h-16" style={{ borderBottom: "1px solid rgb(var(--color-border))" }}>
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-md" style={{ backgroundColor: "#eef2ff" }}>
                  <Menu className="size-6" color="#4f46e5" />
                </div>
                {isOpen && <span className="text-base font-semibold">TailAdmins</span>}
              </div>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" className="size-9 p-0">
                
                  {isOpen ? <ChevronLeft className="size-5" /> : <Menu className="size-5" />}
                </Button>
              </CollapsibleTrigger>
            </div>
            <nav className="flex-1 p-3 space-y-1">
              <SectionLabel isOpen={isOpen}>Menu</SectionLabel>
              <SideLink to="/admin" active={location.pathname === "/admin"} icon={<LayoutDashboard className="size-5" />} label="Dashboard" isOpen={isOpen} />
              <SideLink to="/admin/take-tests" active={location.pathname.startsWith("/admin/take-tests")} icon={<FileCheck2 className="size-5" />} label="Take Tests" isOpen={isOpen} />

              <SidebarGroup
                title="Tables"
                icon={<Table2 className="size-5" />}
                isOpen={isOpen}
                defaultOpen={location.pathname.startsWith("/admin/table")}
              >
                <SideLink to="/admin/exams" active={location.pathname === "/admin/exams"} icon={<ChevronDown className="size-4" />} label="Đề" isOpen={isOpen} />
                <SideLink to="/admin/rooms" active={location.pathname === "/admin/rooms"} icon={<ChevronDown className="size-4" />} label="Phòng thi" isOpen={isOpen} />

              </SidebarGroup>

            </nav>
            <CollapsibleContent />
          </aside>
        </Collapsible>

        <main className="flex-1 min-h-screen">
          <header className="h-16 flex items-center justify-between px-6 sticky top-0 z-10" style={{ backgroundColor: "rgb(var(--color-card))", borderBottom: "1px solid rgb(var(--color-border))" }}>
            <div className="flex items-center gap-3 flex-1 max-w-xl">
              <div className="relative w-full">
                <input
                  placeholder="Search or type command..."
                  className="w-full h-10 pl-10 pr-3 rounded-md text-sm"
                  style={{ backgroundColor: "rgb(var(--color-muted))", color: "rgb(var(--color-foreground))", border: "1px solid rgb(var(--color-border))" }}
                />
                <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2" color="#6b7280" />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" className="size-9 p-0"><Bell className="size-4" /></Button>
              <div className="flex items-center gap-2">
                <CircleUserRound className="size-6" />
                <span className="text-sm hidden sm:block">Musharof</span>
              </div>
            </div>
          </header>
          {/* <div className="p-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card p-6">
                <div className="text-sm muted">Customers</div>
                <div className="mt-2 text-3xl font-bold">3,782</div>
              </div>
              <div className="card p-6">
                <div className="text-sm muted">Orders</div>
                <div className="mt-2 text-3xl font-bold">5,359</div>
              </div>
              <div className="card p-6 md:col-span-2">
                <div className="text-base font-semibold">Monthly Sales</div>
                <div className="mt-4 h-36 rounded-md" style={{ backgroundColor: "#eef2ff" }} />
              </div>
            </div>
            <div className="card p-6">
              <div className="text-base font-semibold">Monthly Target</div>
              <div className="mt-4 h-48 rounded-md" style={{ backgroundColor: "#eef2ff" }} />
            </div>
          </div> */}
          <div className="px-6 py-6">
            <div className="card p-6">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function SideLink({ to, icon, label, active, isOpen }: { to: string; icon: React.ReactNode; label: string; active: boolean; isOpen: boolean }) {
  return (
    <Link
      to={to}
      className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted ${active ? "bg-muted" : ""}`}
      title={label}
    >
      {icon}
      {isOpen && <span>{label}</span>}
    </Link>
  );
}

function SectionLabel({ children, isOpen }: { children: React.ReactNode; isOpen: boolean }) {
  if (!isOpen) return null;
  return <div className="px-2 py-2 text-[11px] uppercase tracking-wide muted">{children}</div>;
}

function SidebarGroup({ title, icon, isOpen, defaultOpen = false, children }: { title: string; icon: React.ReactNode; isOpen: boolean; defaultOpen?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div>
      <button onClick={() => setOpen(!open)} className={`w-full flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-muted ${open ? "bg-muted" : ""}`}>
        {icon}
        {isOpen && <span className="flex-1 text-left">{title}</span>}
        {isOpen && <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : "rotate-0"}`} />}
      </button>
      {open && <div className="mt-1 ml-2 space-y-1">{children}</div>}
    </div>
  );
}


