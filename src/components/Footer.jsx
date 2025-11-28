import { Link } from "react-router-dom";
import { FaGithub } from "react-icons/fa";
import { SiNetlify } from "react-icons/si";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white px-4 py-6 mt-16 font-SansHeadline">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo & Description */}
        <div>
          <h2 className="text-2xl font-bold mb-3">CryptoTrack</h2>
          <p className="text-gray-400">
            Stay updated with the latest cryptocurrency prices, market trends, and expert insights.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="hover:text-blue-500 transition">Home</Link>
            </li>
            <li>
              <Link to="/feature" className="hover:text-blue-500 transition">Feature</Link>
            </li>
            <li>
              <Link to="/pricing" className="hover:text-blue-500 transition">Pricing</Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-blue-500 transition">Blog</Link>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Follow Us</h3>
          <div className="flex gap-4 text-gray-400">
            <a href="https://app.netlify.com/teams/dev-varun-007/projects" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition">
              <SiNetlify size={20} />
            </a>
            <a href="https://github.com/varunwebcodes" target="_blank" rel="noreferrer" className="hover:text-gray-200 transition">
              <FaGithub size={20} />
            </a>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Subscribe</h3>
          <p className="text-gray-400 mb-3">Get crypto updates directly in your inbox.</p>
          <form className="flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded bg-gray-700 text-white focus:outline-none w-full"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded font-semibold transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-4 pt-4 text-center text-gray-500 text-sm">
        &copy; 2025 IN_CRYPTO. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
