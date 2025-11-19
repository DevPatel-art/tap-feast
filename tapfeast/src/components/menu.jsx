import { useEffect, useMemo, useState } from "react";
import { getMenu } from "../lib/db.js";

export default function Menu({ onGoToCart }) {
  const [menu, setMenu] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("tapfeast_cart") || "[]"));
  const [diet, setDiet] = useState("All");

  useEffect(() => {
    setMenu(getMenu());
    const handler = (e) => {
      if (e.key === "tapfeast_menu") setMenu(getMenu());
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  useEffect(() => {
    localStorage.setItem("tapfeast_cart", JSON.stringify(cart));
  }, [cart]);

  const categories = useMemo(() => ["All", ...new Set(menu.map((m) => m.category))], [menu]);

  const filtered = menu.filter((m) => {
    const matchesCat = category === "All" || m.category === category;
    const matchesDiet = diet === "All" || (m.dietary || []).includes(diet.toLowerCase());
    const matchesQuery =
      !query ||
      m.name.toLowerCase().includes(query.toLowerCase()) ||
      m.description.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesDiet && matchesQuery;
  });

  function addToCart(item) {
    setCart((prev) => {
      const idx = prev.findIndex((p) => p.id === item.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 };
        return copy;
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, qty: 1 }];
    });
  }

  function inc(id) {
    setCart((prev) => prev.map((p) => (p.id === id ? { ...p, qty: p.qty + 1 } : p)));
  }
  function dec(id) {
    setCart((prev) =>
      prev
        .map((p) => (p.id === id ? { ...p, qty: Math.max(0, p.qty - 1) } : p))
        .filter((p) => p.qty > 0)
    );
  }

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div className="grid">
      <section className="controls card">
        <div className="controls-row">
          <input
            className="input"
            placeholder="Search dishes…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <select className="input" value={diet} onChange={(e) => setDiet(e.target.value)}>
            <option>All</option>
            <option>veg</option>
            <option>halal</option>
            <option>gf</option>
          </select>
        </div>
        <div className="cart-bar">
          <div>
            <strong>Cart:</strong> {cart.reduce((s, i) => s + i.qty, 0)} items · ${total.toFixed(2)}
          </div>
          <button className="btn primary" onClick={onGoToCart} disabled={cart.length === 0}>
            Review & Submit
          </button>
        </div>
      </section>

      <section className="menu-grid">
        {filtered.map((item) => (
          <article className="menu-card card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <div className="menu-body">
              <div className="menu-top">
                <h3>{item.name}</h3>
                <span className="price">${item.price.toFixed(2)}</span>
              </div>
              <p className="muted">{item.description}</p>
              <div className="tags">
                {item.category && <span className="tag">{item.category}</span>}
                {(item.dietary || []).map((d) => (
                  <span className="tag" key={d}>{d}</span>
                ))}
              </div>
              <button className="btn" onClick={() => addToCart(item)}>Add to cart</button>
            </div>
          </article>
        ))}
      </section>

      <section className="cart-floating card">
        <h3>Your Cart</h3>
        {cart.length === 0 && <p className="muted">No items yet.</p>}
        {cart.map((i) => (
          <div key={i.id} className="cart-row">
            <span>{i.name}</span>
            <div className="qty">
              <button className="icon" onClick={() => dec(i.id)}>-</button>
              <span>{i.qty}</span>
              <button className="icon" onClick={() => inc(i.id)}>+</button>
            </div>
            <span>${(i.price * i.qty).toFixed(2)}</span>
          </div>
        ))}
        <div className="cart-total">
          <strong>Total:</strong> ${total.toFixed(2)}
        </div>
        <button className="btn primary" onClick={onGoToCart} disabled={cart.length === 0}>
          Review & Submit
        </button>
      </section>
    </div>
  );
}
