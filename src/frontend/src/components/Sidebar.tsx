import {
  BarChart3,
  CalendarCheck,
  HardHat,
  Home,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
  Wrench,
} from "lucide-react";
import type { Page } from "../App";

interface SidebarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const navItems: { page: Page; label: string; icon: React.ReactNode }[] = [
  {
    page: "dashboard",
    label: "Dashboard",
    icon: <LayoutDashboard size={17} />,
  },
  { page: "bookings", label: "Bookings", icon: <CalendarCheck size={17} /> },
  { page: "services", label: "Services", icon: <Wrench size={17} /> },
  { page: "customers", label: "Customers", icon: <Users size={17} /> },
  { page: "workers", label: "Workers", icon: <HardHat size={17} /> },
  { page: "reports", label: "Reports", icon: <BarChart3 size={17} /> },
];

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  return (
    <aside
      className="sidebar-gradient fixed left-0 top-0 h-screen w-[240px] flex flex-col z-30"
      data-ocid="sidebar.panel"
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-white/[0.08]">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
          style={{ backgroundColor: "#F97316" }}
        >
          <Home size={17} className="text-white" />
        </div>
        <div>
          <p className="text-white font-bold text-sm leading-tight">
            Urgent Home
          </p>
          <p
            className="text-white/40 text-[11px]"
            style={{ letterSpacing: "0.04em" }}
          >
            Services
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-widest text-white/30">
          Main Menu
        </p>
        {navItems.map((item) => {
          const isActive = currentPage === item.page;
          return (
            <button
              type="button"
              key={item.page}
              onClick={() => onNavigate(item.page)}
              data-ocid={`sidebar.${item.page}.link`}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-150 ${
                isActive
                  ? "text-white"
                  : "text-white/50 hover:text-white/90 hover:bg-white/[0.07]"
              }`}
              style={isActive ? { backgroundColor: "#F97316" } : {}}
            >
              <span className={isActive ? "text-white" : "text-white/50"}>
                {item.icon}
              </span>
              {item.label}
              {item.page === "bookings" && (
                <span className="ml-auto text-[10px] font-semibold bg-white/10 text-white/60 rounded-full px-1.5 py-0.5">
                  15
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom items */}
      <div className="px-3 py-4 border-t border-white/[0.08] space-y-0.5">
        <button
          type="button"
          onClick={() => onNavigate("settings")}
          data-ocid="sidebar.settings.link"
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-150 ${
            currentPage === "settings"
              ? "text-white"
              : "text-white/50 hover:text-white/90 hover:bg-white/[0.07]"
          }`}
          style={
            currentPage === "settings" ? { backgroundColor: "#F97316" } : {}
          }
        >
          <Settings
            size={17}
            className={
              currentPage === "settings" ? "text-white" : "text-white/50"
            }
          />
          Settings
        </button>
        <button
          type="button"
          data-ocid="sidebar.logout.button"
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-150 text-white/50 hover:text-white/90 hover:bg-white/[0.07]"
        >
          <LogOut size={17} className="text-white/50" />
          Logout
        </button>
      </div>
    </aside>
  );
}
