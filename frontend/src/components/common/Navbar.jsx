import { Bell, Search, Code2 } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-white/10 bg-[#09090b]/90 px-8 backdrop-blur-xl">

      {/* Left section */}
      <div>
        <p className="text-sm text-gray-500">
          Workspace / PatchPilot
        </p>

        <h2 className="text-lg font-semibold text-white">
          Developer Workspace
        </h2>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">

        {/* Search */}
        <button className="hidden items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm text-gray-500 transition hover:border-white/20 hover:text-white md:flex">
          <Search size={16} />

          Search

          <span className="ml-4 rounded bg-white/5 px-2 py-1 text-xs">
            Ctrl K
          </span>
        </button>

        {/* Notifications */}
        <button
          className="rounded-lg p-2 text-gray-400 transition hover:bg-white/5 hover:text-white"
          aria-label="Notifications"
        >
          <Bell size={19} />
        </button>

        {/* Code icon */}
        <button
          className="rounded-lg p-2 text-gray-400 transition hover:bg-white/5 hover:text-white"
          aria-label="Developer tools"
        >
          <Code2 size={20} />
        </button>

        {/* Profile */}
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500/20 text-sm font-semibold text-indigo-300">
          S
        </div>

      </div>
    </header>
  );
}