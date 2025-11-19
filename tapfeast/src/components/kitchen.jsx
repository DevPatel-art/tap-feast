import { useEffect, useState } from "react";
import { getOrders, setOrderStatus } from "../lib/db.js";

function timeAgo(ts) {
  const m = Math.max(1, Math.round((Date.now() - ts) / 60000));
  return m <= 1 ? "just now" : `${m} min ago`;
}

export default function Kitchen() {
  const [orders, setOrders] = useState([]);

  function refresh() {
    setOrders(getOrders());
  }

  useEffect(() => {
    refresh();
    const handler = (e) => {
      if (e.key === "tapfeast_orders") refresh();
    };
    window.addEventListener("storage", handler);
    const id = setInterval(refresh, 2000);
    return () => {
      window.removeEventListener("storage", handler);
      clearInterval(id);
    };
  }, []);

  function setStatus(id, status) {
    setOrderStatus(id, status);
    refresh();
  }

  return (
    <div className="kitchen">
      <h2>Kitchen Display</h2>
      <div className="kitchen-grid">
        {orders.map((o) => (
          <div key={o.id} className={`ticket card status-${o.status}`}>
            <div className="ticket-head">
              <strong>Order #{o.id.slice(-5).toUpperCase()}</strong>
              <span className="muted">{timeAgo(o.ts)}</span>
            </div>
            <ul className="ticket-items">
              {o.items.map((i) => (
                <li key={i.id}>{i.qty} × {i.name}</li>
              ))}
            </ul>
            {o.note && <div className="note">Note: {o.note}</div>}
            <div className="row-actions">
              <button className="btn" onClick={()=>setStatus(o.id,"preparing")}>Preparing</button>
              <button className="btn" onClick={()=>setStatus(o.id,"ready")}>Ready</button>
              <button className="btn" onClick={()=>setStatus(o.id,"served")}>Served</button>
            </div>
          </div>
        ))}
        {orders.length === 0 && <p className="muted">No orders yet.</p>}
      </div>
    </div>
  );
}
