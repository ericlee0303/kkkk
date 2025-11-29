import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="p-3 bg-dark text-white">
      <Link to="/list" className="me-3 text-white">List</Link>
      <Link to="/create" className="text-white">Create</Link>
    </nav>
  );
}