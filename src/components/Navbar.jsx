import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-purple-800 text-white w-full px-4 sm:px-6 py-4 shadow-lg fixed top-0 left-0 z-50">
      <div className="max-w-8xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <Link to='/'>
          <h1 className="text-2xl font-bold uppercase font-Zalando">In_Crypto</h1>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-md font-SansHeadline">
          <Link to='/' className="hover:text-blue-400 transition">Home</Link>
          <Link to='/feature' className="hover:text-blue-400 transition">Feature</Link>
          <Link to='/pricing' className="hover:text-blue-400 transition">Pricing</Link>
          <Link to='/blog' className="hover:text-blue-400 transition">Blog</Link>


          {/* Buttons */}
          <button className="px-4 py-1 bg-white/10 border border-white/30 rounded-md hover:bg-white/70 hover:text-black transition">
            Login
          </button>
          <button className="px-4 py-1 bg-blue-500 rounded hover:bg-blue-600 transition">
            Signup
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-3xl focus:outline-none"
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {open && (
        <div className="md:hidden flex flex-col gap-4 bg-purple-600 mt-4 px-4 sm:px-6 py-4 rounded-lg shadow-lg font-SansHeadline">

          <Link to='/' className="hover:text-black hover:bg-white/80 px-3 rounded transition">Home</Link>
          <Link to='/feature' className="hover:text-blue-400 hover:bg-white/80 px-3 rounded transition">Feature</Link>
          <Link to='/pricing' className="hover:text-blue-400 hover:bg-white/80 px-3 rounded transition">Pricing</Link>
          <Link to='/blog' className="hover:text-blue-400 hover:bg-white/80 px-3 rounded transition">Blog</Link>


          {/* Buttons */}
          <button className="w-full px-4 py-2 bg-white/20 border border-white rounded-md hover:text-black hover:bg-white/60 transition">
            Login
          </button>
          <button className="w-full px-4 py-2 bg-blue-500 rounded-md hover:bg-blue-600 transition">
            Signup
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
