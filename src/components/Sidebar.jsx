import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Wallet,
  Star,
  Newspaper,
  User,
  LineChart,
  X,
} from "lucide-react";

function Sidebar({ open, setOpen }) {
  const menu = [
    {
      name: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      path: "/dashboard",
    },
    {
      name: "Portfolio",
      icon: <Wallet size={20} />,
      path: "/portfolio",
    },
    {
      name: "Watchlist",
      icon: <Star size={20} />,
      path: "/watchlist",
    },
    {
      name: "News",
      icon: <Newspaper size={20} />,
      path: "/news",
    },
    {
      name: "Profile",
      icon: <User size={20} />,
      path: "/profile",
    },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static top-0 left-0 z-50
          h-screen w-72
          bg-slate-950/95 backdrop-blur-xl
          border-r border-slate-800
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <NavLink
            to="/"
            className="flex items-center gap-3"
          >
            <div className="p-3 rounded-2xl bg-gradient-to-r from-emerald-400 to-cyan-500">
              <LineChart className="text-white" size={26} />
            </div>

            <div>
              <h1 className="text-white font-bold text-2xl">
                StockPro
              </h1>

              <p className="text-slate-400 text-sm">
                Smart Investing
              </p>
            </div>
          </NavLink>

          <button
            onClick={() => setOpen(false)}
            className="lg:hidden text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <div className="p-5 space-y-3">
          {menu.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-300
                ${
                  isActive
                    ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              {item.icon}
              <span className="font-medium">
                {item.name}
              </span>
            </NavLink>
          ))}
        </div>

        {/* Bottom */}
        <div className="absolute bottom-6 left-5 right-5">
         
        </div>
      </aside>
    </>
  );
}

export default Sidebar;