import { useState } from "react";
import { Menu } from "lucide-react";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

function DashboardLayout({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#020617] flex">
      {/* Sidebar */}
      <Sidebar open={open} setOpen={setOpen} />

      {/* Main */}
      <div className="flex-1 flex flex-col lg:ml-72">

        {/* Mobile Header */}
        <div className="lg:hidden h-16 flex items-center justify-between px-5 border-b border-slate-800 bg-slate-950 sticky top-0 z-30">

          <button
            onClick={() => setOpen(true)}
            className="text-white"
          >
            <Menu size={28} />
          </button>

          <h2 className="text-xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            StockPro
          </h2>

          <div className="w-7" />
        </div>

        {/* Desktop Topbar */}
        <div className="hidden lg:block">
          <Topbar />
        </div>

        {/* Content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto">

          <div className="max-w-7xl mx-auto">
            {children}
          </div>

        </main>

      </div>
    </div>
  );
}

export default DashboardLayout;