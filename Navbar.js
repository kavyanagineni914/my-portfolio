import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-lg">
      <ul className="flex justify-center gap-8 text-lg font-medium">
        <li><Link to="/" className="hover:text-blue-400 transition">Home</Link></li>
        <li><Link to="/about" className="hover:text-blue-400 transition">About</Link></li>
        <li><Link to="/projects" className="hover:text-blue-400 transition">Projects</Link></li>
        <li><Link to="/contact" className="hover:text-blue-400 transition">Contact</Link></li>
      </ul>
    </nav>
  );
}
