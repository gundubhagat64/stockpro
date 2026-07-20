import { Link } from "react-router-dom";
import { LineChart, Mail, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-[#020617]">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Logo */}
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-500 p-2">
                <LineChart className="text-white" />
              </div>

              <h2 className="text-2xl font-bold text-white">
                StockPro
              </h2>
            </div>

            <p className="mt-5 text-slate-400 leading-7">
              A modern stock market dashboard to track live prices,
              manage portfolios, monitor watchlists and stay updated
              with financial news.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <div className="space-y-3">
              <Link
                to="/"
                className="block text-slate-400 hover:text-emerald-400 transition"
              >
                Home
              </Link>

              <Link
                to="/dashboard"
                className="block text-slate-400 hover:text-emerald-400 transition"
              >
                Dashboard
              </Link>

              <Link
                to="/portfolio"
                className="block text-slate-400 hover:text-emerald-400 transition"
              >
                Portfolio
              </Link>

              <Link
                to="/watchlist"
                className="block text-slate-400 hover:text-emerald-400 transition"
              >
                Watchlist
              </Link>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Resources
            </h3>

            <div className="space-y-3">
              <Link
                to="/news"
                className="block text-slate-400 hover:text-emerald-400 transition"
              >
                Market News
              </Link>

              <Link
                to="/live-market"
                className="block text-slate-400 hover:text-emerald-400 transition"
              >
                Live Market
              </Link>

              <Link
                to="/profile"
                className="block text-slate-400 hover:text-emerald-400 transition"
              >
                Profile
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Connect
            </h3>

            <div className="space-y-4">
              <a
                href="https://github.com/gundubhagat64"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-400 hover:text-white transition"
              >
                <FaGithub size={18} />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/gundubhagat2004/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-400 hover:text-white transition"
              >
                <FaLinkedin size={18} />
                LinkedIn
              </a>

              <a
                href="mailto:your@email.com"
                className="flex items-center gap-3 text-slate-400 hover:text-white transition"
              >
                <Mail size={18} />
                Email
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-slate-800 pt-8 md:flex-row">
          <p className="text-center text-sm text-slate-500 md:text-left">
            © {new Date().getFullYear()} StockPro. Built with React, Tailwind CSS,
            Supabase & Finnhub API.
          </p>

          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="rounded-full bg-slate-800 p-3 text-white transition hover:bg-emerald-500"
          >
            <ArrowUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;