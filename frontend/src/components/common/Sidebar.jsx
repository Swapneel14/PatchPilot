import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Code2,
  History,
  Settings,
  ShieldCheck,
  PanelLeftClose,
} from "lucide-react";

const navigation = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "New Review", path: "/new-review", icon: Code2 },
  { name: "Review History", path: "/history", icon: History },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-30 flex h-screen w-64 flex-col border-r border-white/10 bg-[#0e0e12]">
      <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-indigo-500/15 p-2 text-indigo-400">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-white">
              PatchPilot
            </h1>
            <p className="text-xs text-gray-500">AI Code Review Council</p>
          </div>
        </div>
        <PanelLeftClose size={18} className="text-gray-500" />
      </div>

      <div className="px-4 py-7">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
          Workspace
        </p>

        <nav className="space-y-2">
          {navigation.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                  isActive
                    ? "bg-indigo-500/15 font-medium text-indigo-400"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <Icon size={19} />
              {name}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="mt-auto border-t border-white/10 p-4">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-400 hover:bg-white/5 hover:text-white">
          <Settings size={19} />
          Settings
        </button>

        <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-sm font-medium text-white">Review Council</p>
          <p className="mt-1 text-xs leading-5 text-gray-500">
            Multiple AI perspectives. One better codebase.
          </p>
        </div>
      </div>
    </aside>
  );
}