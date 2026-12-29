import { Link, NavLink } from "react-router-dom";
import authStore from "../features/auth/store/authStore";
import Logo from "./Logo";

const Navbar = () => {
  const user = authStore((state) => state.user);
  const checkingAuth = authStore((state) => state.checkingAuth);

  const navLinks = [
    { name: "Discover", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="border-b border-slate-800 bg-slate-950 text-white">
      <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center">
          <Logo variant="dark" className="w-32 sm:w-44" />
        </Link>

        {/* Navigation links */}
        <div className="order-last flex w-full flex-wrap items-center justify-center gap-4 sm:order-none sm:w-auto sm:gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? "text-sky-400" : "text-slate-300 hover:text-white"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Authentication buttons */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {!checkingAuth &&
            (user ? (
              <Link
                to="/dashboard"
                className="rounded-lg bg-sky-400 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-sky-300"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium hover:text-sky-400"
                >
                  Login
                </Link>

                <Link
                  to="/join-us"
                  className="rounded-lg bg-sky-400 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-sky-300"
                >
                  Join Us
                </Link>
              </>
            ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
