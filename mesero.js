import {
  db,
  collection,
  addDoc,
  onSnapshot
} from "./firebase.js";

// ================= DATOS =================
let cart = [];

const productsDiv = document.getElementById("products");
const cartDiv = document.getElementById("cart");
const ordersDiv = document.getElementById("orders");

// ================= PRODUCTOS =================
async function loadProducts() {

  onSnapshot(collection(db, "productos"), (snap) => {

    let html = "";

    snap.forEach((doc) => {

      const p = doc.data();

      html += `
        <button onclick="addToCart('${p.name}', ${p.price})">
          ${p.name} - $${p.price}
        </button>
      `;

    });

    productsDiv.innerHTML = html;

  });

}

// ================= CARRITO =================
window.addToCart = function(name, price) {
  cart.push({ name, price, cantidad: 1 });
  renderCart();
};

function renderCart() {
  cartDiv.innerHTML = cart.length
    ? cart.map(p => `${p.name} - $${p.price}`).join("<br>")
    : "Carrito vacío";
}

// ================= ENVIAR PEDIDO =================
window.send = async function() {

  if (cart.length === 0) {
    alert("Carrito vacío");
    return;
  }

  const mesa = document.getElementById("mesa").value;

  let total = cart.reduce((a, b) => a + b.price, 0);

  await addDoc(collection(db, "pedidos"), {
    mesa,
    mesero: "mesero",
    items: cart,
    total,
    status: "pendiente"
  });

  cart = [];
  renderCart();

  alert("Pedido enviado a cocina");
};

// ================= INICIO =================
loadProducts();
renderCart();
// ================= PEDIDOS DEL MESERO =================

function cargarPedidos() {

  const q = query(
    collection(db, "pedidos"),
    where("mesero", "==", "mesero")
  );

  onSnapshot(q, (snapshot) => {

    let html = "";

    snapshot.forEach((doc) => {

      const p = doc.data();

      html += `
        <div class="card">

          <b>Mesa ${p.mesa}</b><br>

          ${p.items.map(i => `${i.name} x${i.cantidad}`).join("<br>")}

          <br><br>

          Total: $${p.total}

          <br><br>

          Estado:
          ${
            p.status == "listo"
            ? "<span style='color:#00ff99;font-weight:bold'>✅ LISTO</span>"
            : "<span style='color:orange'>🕒 EN COCINA</span>"
          }

        </div>
      `;

    });

    ordersDiv.innerHTML = html || "Sin pedidos";

  });

}
loadProducts();
renderCart();
cargarPedidos();