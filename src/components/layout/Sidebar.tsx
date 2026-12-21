import { PanelLeftClose, PanelLeftOpen, SquarePen, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { NAV_ITEMS } from "@/lib/navigation";
import { cn } from "@/lib/utils";

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
  onClose?: () => void;
}

const row = "flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors";
const iconButton = "grid size-9 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground";

export function Sidebar({ collapsed = false, onToggle, onClose }: SidebarProps) {
  const label = cn("truncate", collapsed && "sr-only");

  return (
    <div className="flex h-full flex-col gap-4 bg-sidebar p-3">
      <div className={cn("flex items-center justify-between", collapsed && "flex-col gap-2")}>
        <Link to="/" onClick={onClose} className="flex items-center gap-2 rounded-lg px-1.5" aria-label="Learnova home">
          <span className="grid size-7 place-items-center rounded-lg bg-primary text-sm font-bold text-white">L</span>
          {!collapsed && <span className="text-base font-semibold tracking-tight">Learnova</span>}
        </Link>
        {onToggle && (
          <button type="button" onClick={onToggle} className={iconButton} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}>
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
        )}
        {onClose && (
          <button type="button" onClick={onClose} className={iconButton} aria-label="Close menu">
            <X size={18} />
          </button>
        )}
      </div>

      <Link to="/tutor" state={{ newChat: true }} onClick={onClose} title="New Chat" className={cn(row, "border hover:bg-muted")}>
        <SquarePen size={18} className="shrink-0 text-ai" />
        <span className={label}>New Chat</span>
      </Link>

      <nav aria-label="Main" className="flex-1 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(({ path, label: text, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            onClick={onClose}
            title={text}
            className={({ isActive }) =>
              cn(row, isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground")
            }
          >
            <Icon size={18} className="shrink-0" />
            <span className={label}>{text}</span>
          </NavLink>
        ))}
      </nav>

      {/* Mock profile until an auth API exists */}
      <Link to="/settings" onClick={onClose} title="Karan (mock profile)" className="flex items-center gap-3 border-t px-1.5 pt-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold">K</span>
        <span className={cn("min-w-0", collapsed && "sr-only")}>
          <span className="block truncate text-sm font-medium">Karan</span>
          <span className="block truncate text-xs text-muted-foreground">Mock profile</span>
        </span>
      </Link>
    </div>
  );
}
