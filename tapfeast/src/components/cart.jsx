import { useEffect, useState } from "react";
import { createOrder } from "../lib/db.js";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("tapfeast_cart") || "[]"));
  const [note, setNote] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem("tapfeast_cart", JSON.stringify(cart));
  }, [cart]);

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  function submitOrder() {
    if (cart.length === 0) return;
    createOrder({ items: cart, note });
    setCart([]);
    localStorage.setItem("tapfeast_cart", "[]");
    alert("Order placed! The kitchen has received it.");
    navigate("/kitchen");
  }

  return (
    <div className="card">
      <h2>Review & Confirm</h2>
      {cart.length === 0 ? (
        <p className="muted">Your cart is empty.</p>
      ) : (
        <>
          <div className="table">
            <div className="row head">
              <div>Item</div><div>Qty</div><div>Price</div><div>Total</div>
            </div>
            {cart.map((i) => (
              <div className="row" key={i.id}>
                <div>{i.name}</div>
                <div>{i.qty}</div>
                <div>${i.price.toFixed(2)}</div>
                <div>${(i.price * i.qty).toFixed(2)}</div>
              </div>
            ))}
          </div>

          <label className="stack">
            <span>Special instructions (optional)</span>
            <textarea
              className="input"
              placeholder="e.g., no onions, extra spicy"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </label>

          <div className="confirm-bar">
            <div><strong>Total:</strong> ${total.toFixed(2)}</div>
            <button className="btn primary" onClick={submitOrder}>
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}
