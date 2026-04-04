function Navbar() {
  return (
    <nav>
      <div className="logo">
        Waste<span>Less</span>
      </div>

      <ul className="nav-links">
        <li><a href="#problem">Problem</a></li>
        <li><a href="#features">Features</a></li>
        <li><a href="#team">Team</a></li>
        <li><a href="#tech">Tech</a></li>
      </ul>

      <button className="nav-cta">
        View on GitHub →
      </button>
    </nav>
  );
}

export default Navbar;