import { NavLink } from "react-router-dom";
import { BookOpen, Heart, Library, Search } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const navItems = [
    {
      name: "Home",
      path: "/",
      icon: null,
    },
    {
      name: "Discover",
      path: "/discover",
      icon: <Search size={16} />,
    },
    {
      name: "My Bookshelf",
      path: "/bookshelf",
      icon: <Library size={16} />,
    },
    {
      name: "Wishlist",
      path: "/wishlist",
      icon: <Heart size={16} />,
    },
  ];

  return (
    <header className="navbar">
      <NavLink to="/" className="navbar-brand">
        <div className="brand-icon">
          <BookOpen size={23} />
        </div>

        <div className="brand-text">
          <span className="brand-name">litloop</span>
          <span className="brand-tagline">a little world of books</span>
        </div>
      </NavLink>

      <nav className="navbar-links">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
          end={item.path === "/"}
className="nav-link"
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="navbar-decoration">
        <span>made for book lovers</span>
        <Heart size={17} />
      </div>
    </header>
  );
}

export default Navbar;