import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  LineChart,
  Home,
  LayoutDashboard,
  Wallet,
  Star,
  Newspaper,
  UserCircle,
  LogOut,
} from "lucide-react";

import { getCurrentUser, logoutUser } from "../api/authApi";

function Navbar() {
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
    };

    fetchUser();
  }, []);

  const handleLogout = async () => {
    await logoutUser();
    navigate("/login");
    window.location.reload();
  };

  const menu = [
    {
      name: "Home",
      path: "/",
      icon: <Home size={18} />,
    },
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={18} />,
    },
    {
      name: "Portfolio",
      path: "/portfolio",
      icon: <Wallet size={18} />,
    },
    {
      name: "Watchlist",
      path: "/watchlist",
      icon: <Star size={18} />,
    },
    {
      name: "News",
      path: "/news",
      icon: <Newspaper size={18} />,
    },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 border-b border-slate-800 bg-[#020617]/90 backdrop-blur-xl">

        <div className="max-w-7xl mx-auto px-5">

          <div className="flex h-16 items-center justify-between">

            {/* Logo */}
            <NavLink
              to="/"
              className="flex items-center gap-3"
            >
              <div className="rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 p-2">
                <LineChart className="text-white" size={24} />
              </div>

              <span className="text-2xl font-bold text-white">
                StockPro
              </span>
            </NavLink>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-8">

              {menu.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-2 transition ${
                      isActive
                        ? "text-emerald-400"
                        : "text-slate-300 hover:text-white"
                    }`
                  }
                >
                  {item.icon}
                  {item.name}
                </NavLink>
              ))}

            </div>

            {/* Desktop Right */}
            <div className="hidden lg:flex items-center gap-4">

              {user ? (
                <>
                  <span className="text-slate-300">
                    Hi, {user.email.split("@")[0]}
                  </span>

                  <NavLink to="/profile">
                    <UserCircle
                      className="text-emerald-400"
                      size={34}
                    />
                  </NavLink>

                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 rounded-xl bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <NavLink
                    to="/login"
                    className="text-slate-300 hover:text-white"
                  >
                    Login
                  </NavLink>

                  <NavLink
                    to="/register"
                    className="rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-5 py-2 text-white"
                  >
                    Register
                  </NavLink>
                </>
              )}

            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden text-white"
            >
              {open ? <X size={28} /> : <Menu size={28} />}
            </button>

          </div>

        </div>

      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden border-b border-slate-800 bg-slate-950">

          <div className="space-y-2 p-5">

            {menu.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-xl p-3 text-slate-300 hover:bg-slate-800 hover:text-white"
              >
                {item.icon}
                {item.name}
              </NavLink>
            ))}

            <hr className="border-slate-800" />

            {user ? (
              <>
                <NavLink
                  to="/profile"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-xl p-3 text-slate-300 hover:bg-slate-800"
                >
                  <UserCircle size={18} />
                  Profile
                </NavLink>

                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-xl bg-red-500 p-3 text-white"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl border border-slate-700 p-3 text-center text-white"
                >
                  Login
                </NavLink>

                <NavLink
                  to="/register"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 p-3 text-center text-white"
                >
                  Register
                </NavLink>
              </>
            )}

          </div>

        </div>
      )}
    </>
  );
}

export default Navbar;