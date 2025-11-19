import { useEffect, useState } from "react";
import { addMenuItem, deleteMenuItem, getMenu, updateMenuItem, clearAll } from "../lib/db.js";

const emptyForm = {
  name: "",
  price: "",
  category: "Starters",
  image: "",
  description: "",
  dietary: ""
};

export default function Admin() {
  const [menu, setMenu] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    setMenu(getMenu());
    const handler = (e) => {
      if (e.key === "tapfeast_menu") setMenu(getMenu());
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  function submit(e) {
    e.preventDefault();
    const payload = {
      name: form.name.trim(),
      price: Number(form.price),
      category: form.category,
      image: form.image.trim(),
      description: form.description.trim(),
      dietary: form.dietary
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean)
    };
    if (!payload.name || isNaN(payload.price)) {
      alert("Please provide a valid name and price.");
      return;
    }
    if (editingId) {
      updateMenuItem(editingId, payload);
      setEditingId(null);
    } else {
      addMenuItem(payload);
    }
    setForm(emptyForm);
    setMenu(getMenu());
  }

  function edit(item) {
    setEditingId(item.id);
    setForm({
      name: item.name,
      price: String(item.price),
      category: item.category,
      image: item.image,
      description: item.description,
      dietary: (item.dietary || []).join(", ")
    });
  }

  function remove(id) {
    if (confirm("Delete this item?")) {
      deleteMenuItem(id);
      setMenu(getMenu());
    }
  }

  return (
    <div className="admin-grid">
      <form className="card" onSubmit={submit}>
        <h2>{editingId ? "Edit Menu Item" : "Add Menu Item"}</h2>
        <label className="stack">
          <span>Name</span>
          <input className="input" value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})}/>
        </label>
        <label className="stack">
          <span>Price</span>
          <input className="input" type="number" step="0.01" value={form.price} onChange={(e)=>setForm({...form, price:e.target.value})}/>
        </label>
        <label className="stack">
          <span>Category</span>
          <select className="input" value={form.category} onChange={(e)=>setForm({...form, category:e.target.value})}>
            <option>Starters</option>
            <option>Mains</option>
            <option>Desserts</option>
            <option>Drinks</option>
          </select>
        </label>
        <label className="stack">
          <span>Image URL</span>
          <input className="input" value={form.image} onChange={(e)=>setForm({...form, image:e.target.value})}/>
        </label>
        <label className="stack">
          <span>Description</span>
          <textarea className="input" value={form.description} onChange={(e)=>setForm({...form, description:e.target.value})}/>
        </label>
        <label className="stack">
          <span>Dietary (comma separated, e.g., veg, gf, halal)</span>
          <input className="input" value={form.dietary} onChange={(e)=>setForm({...form, dietary:e.target.value})}/>
        </label>
        <div className="row-actions">
          <button className="btn primary" type="submit">{editingId ? "Save Changes" : "Add Item"}</button>
          {editingId && (
            <button className="btn" type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}>
              Cancel
            </button>
          )}
          <button className="btn danger" type="button" onClick={() => { if (confirm("Reset to default menu and clear orders?")) clearAll(); setMenu(getMenu()); }}>
            Reset All
          </button>
        </div>
      </form>

      <section className="card">
        <h2>Current Menu</h2>
        <div className="admin-list">
          {menu.map((m) => (
            <div key={m.id} className="admin-row">
              <div className="admin-item">
                <img src={m.image} alt={m.name} />
                <div>
                  <strong>{m.name}</strong>
                  <div className="muted">{m.category} · ${(m.price).toFixed(2)}</div>
                  <div className="muted small">{m.description}</div>
                  <div className="tags">
                    {(m.dietary||[]).map((d)=>(<span key={d} className="tag">{d}</span>))}
                  </div>
                </div>
              </div>
              <div className="row-actions">
                <button className="btn" onClick={()=>edit(m)}>Edit</button>
                <button className="btn danger" onClick={()=>remove(m.id)}>Delete</button>
              </div>
            </div>
          ))}
          {menu.length === 0 && <p className="muted">No items yet.</p>}
        </div>
      </section>
    </div>
  );
}
