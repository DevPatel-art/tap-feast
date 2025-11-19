import { NavLink, Routes, Route, useNavigate } from "react-router-dom";
import Header from "./components/header.jsx";
import Menu from "./components/Menu.jsx";
import Cart from "./components/Cart.jsx";
import Admin from "./components/Admin.jsx";
import Kitchen from "./components/Kitchen.jsx";

export default function App() {
  const navigate = useNavigate();

  return (
    <div className="app">
      <Header />
      <nav className="topnav container">
        <NavLink to="/" end>Menu</NavLink>
        <NavLink to="/cart">Cart / Review</NavLink>
        <NavLink to="/admin">Owner Admin</NavLink>
        <NavLink to="/kitchen">Kitchen Display</NavLink>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<Menu onGoToCart={() => navigate("/cart")} />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/kitchen" element={<Kitchen />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container">© {new Date().getFullYear()} TapFeast</div>
      </footer>
    </div>
  );
}
