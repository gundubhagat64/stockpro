import { Search, Bell, UserCircle } from "lucide-react";
import { Link } from "react-router-dom";

function Topbar() {
  return (
    <header className="sticky top-0 z-20 bg-[#020617]/80 backdrop-blur-xl border-b border-slate-800">

      <div className="px-8 py-5 flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold text-white">
            Dashboard
          </h1>

          <p className="text-slate-400 mt-1">
            Welcome back 👋 Track your investments in real time.
          </p>
        </div>

        <div className="flex items-center gap-5">

          {/* Search */}
          <div className="hidden xl:flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3">

            <Search className="text-slate-400" size={18} />

            <input
              placeholder="Search Stock..."
              className="bg-transparent outline-none text-white placeholder:text-slate-500"
            />

          </div>

          {/* Notification */}
          <button className="relative p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500 transition">

            <Bell className="text-white" size={20} />

            <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full"></span>

          </button>

          {/* Profile */}
          <Link
            to="/profile"
            className="hover:scale-110 transition"
          >
            <UserCircle
              size={42}
              className="text-emerald-400"
            />
          </Link>

        </div>

      </div>

    </header>
  );
}

export default Topbar;