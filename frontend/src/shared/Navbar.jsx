import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="w-full bg-slate-950 text-slate-200">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-10">
        <div className="flex items-center gap-14">
          <Link
            to="/discover"
            className="flex items-center gap-4 text-xl font-bold tracking-tight text-white"
          >
            <span className="h-11 w-11 shrink-0 rounded-full bg-sky-300" />
            <span>Task Flow</span>
          </Link>

          <ul className="flex items-center gap-8 text-[15px] font-medium text-slate-300">
            <li>
              <Link to="/discover" className="hover:text-white">
                Discover
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <Link
          to="/join-us"
          className="inline-flex items-center justify-center rounded-xl bg-rose-300 px-7 py-2 text-[15px] font-medium text-gray-900 hover:bg-rose-400"
        >
          Join Us
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;
