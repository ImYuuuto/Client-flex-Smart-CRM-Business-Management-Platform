import { Link, NavLink } from "react-router-dom";
import authStore from "../features/auth/store/authStore";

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
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold">
          Client <span className="text-sky-400">Flex</span>
        </Link>

        {/* Navigation links */}
        <div className="flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive
                    ? "text-sky-400"
                    : "text-slate-300 hover:text-white"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Authentication buttons */}
        <div className="flex items-center gap-3">
          {!checkingAuth &&
            (user ? (
              <Link
                to="/tasks"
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