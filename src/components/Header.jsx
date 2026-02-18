import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="d-flex gap-3 bg-light mb-3 p-3">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about-us">About</NavLink>
    </header>
  );
}
