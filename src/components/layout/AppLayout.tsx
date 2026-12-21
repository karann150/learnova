import { Menu } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Sidebar } from "./Sidebar";

const STORAGE_KEY = "learnova.sidebar-collapsed";

export function AppLayout() {
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem(STORAGE_KEY) === "true");
  const drawer = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();
  const closeDrawer = () => drawer.current?.close();

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(collapsed));
  }, [collapsed]);

  useEffect(() => {
    drawer.current?.close();
  }, [pathname]);

  // Close the mobile drawer if the window grows to desktop width
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const onChange = () => query.matches && drawer.current?.close();
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="flex h-dvh">
      <aside className={cn("hidden shrink-0 border-r md:block", collapsed ? "w-16" : "w-64")}>
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((value) => !value)} />
      </aside>

      <dialog
        ref={drawer}
        aria-label="Menu"
        onClick={(event) => event.target === event.currentTarget && closeDrawer()}
        className="m-0 h-dvh max-h-none w-72 max-w-[85vw] border-r backdrop:bg-black/30"
      >
        <Sidebar onClose={closeDrawer} />
      </dialog>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-3 border-b bg-sidebar px-4 md:hidden">
          <button type="button" onClick={() => drawer.current?.showModal()} aria-label="Open menu" className="grid size-9 place-items-center rounded-lg hover:bg-muted">
            <Menu size={20} />
          </button>
          <span className="font-semibold">Learnova</span>
        </header>
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
