function Navbar({ setPage }) {
  return (
    <div className="navbar">
      <h2 onClick={() => setPage("home")}>EventX</h2>

      <div className="nav-links">
        <span onClick={() => setPage("home")}>Home</span>
        <span onClick={() => setPage("login")}>Login</span>
        <span onClick={() => setPage("signup")}>Signup</span>
      </div>
    </div>
  );
}
export default Navbar;