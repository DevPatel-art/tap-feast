import { nanoid } from "nanoid";

// ---- KEYS ----
const MENU_KEY = "tapfeast_menu";
const ORDERS_KEY = "tapfeast_orders";

// ---- Bootstrap sample menu once ----
const defaultMenu = [
  {
    id: nanoid(),
    name: "Margherita Pizza",
    price: 12.99,
    category: "Mains",
    image: "https://picsum.photos/seed/margherita/800/500",
    description: "Classic pizza with tomato, mozzarella, fresh basil.",
    dietary: ["veg"]
  },
  {
    id: nanoid(),
    name: "Chicken Tikka Bowl",
    price: 14.49,
    category: "Mains",
    image: "https://picsum.photos/seed/chicken-tikka/800/500",
    description: "Grilled chicken tikka with rice and salad.",
    dietary: ["halal", "gf"]
  },
  {
    id: nanoid(),
    name: "Caesar Salad",
    price: 9.5,
    category: "Starters",
    image: "https://picsum.photos/seed/caesar-salad/800/500",
    description: "Romaine, parmesan, croutons, house Caesar dressing.",
    dietary: []
  },
  {
    id: nanoid(),
    name: "Brownie Sundae",
    price: 6.99,
    category: "Desserts",
    image: "https://picsum.photos/seed/brownie-sundae/800/500",
    description: "Warm brownie, vanilla ice cream, chocolate sauce.",
    dietary: []
  }
];

function ensureMenu() {
  if (!localStorage.getItem(MENU_KEY)) {
    localStorage.setItem(MENU_KEY, JSON.stringify(defaultMenu));
  }
  if (!localStorage.getItem(ORDERS_KEY)) {
    localStorage.setItem(ORDERS_KEY, JSON.stringify([]));
  }
}
ensureMenu();

// ---- Helpers ----
const read = (key) => JSON.parse(localStorage.getItem(key) || "[]");
const write = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
  // Also notify other tabs/routes via storage/broadcast
  if (typeof window !== "undefined") {
    window.dispatchEvent(new StorageEvent("storage", { key }));
  }
};

// ---- Menu CRUD ----
export function getMenu() {
  return read(MENU_KEY);
}
export function addMenuItem(item) {
  const list = getMenu();
  list.push({ id: nanoid(), ...item });
  write(MENU_KEY, list);
}
export function updateMenuItem(id, patch) {
  const list = getMenu().map((m) => (m.id === id ? { ...m, ...patch } : m));
  write(MENU_KEY, list);
}
export function deleteMenuItem(id) {
  const list = getMenu().filter((m) => m.id !== id);
  write(MENU_KEY, list);
}

// ---- Orders ----
export function getOrders() {
  return read(ORDERS_KEY);
}
export function createOrder({ items, note }) {
  const newOrder = {
    id: nanoid(),
    ts: Date.now(),
    status: "new", // new | preparing | ready | served
    items, // [{id,name,qty,price}]
    note: note || ""
  };
  const list = getOrders();
  list.unshift(newOrder);
  write(ORDERS_KEY, list);
  return newOrder;
}
export function setOrderStatus(id, status) {
  const list = getOrders().map((o) => (o.id === id ? { ...o, status } : o));
  write(ORDERS_KEY, list);
}
export function clearAll() {
  write(MENU_KEY, defaultMenu);
  write(ORDERS_KEY, []);
}
