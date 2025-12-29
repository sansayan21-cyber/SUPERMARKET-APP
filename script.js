let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = 0;

const cartDiv = document.getElementById("cart");
const checkoutDiv = document.getElementById("checkout");
const cartItems = document.getElementById("cart-items");
const totalSpan = document.getElementById("total");
const cartCount = document.getElementById("cart-count");


function saveCart(){
  localStorage.setItem("cart", JSON.stringify(cart));
}


function addToCart(name, price){
  const item = cart.find(i => i.name === name);
  if(item) item.qty++;
  else cart.push({name, price, qty:1});
  saveCart();
  updateCart();
}


function updateCart(){
  cartItems.innerHTML="";
  total = 0;

  cart.forEach(item=>{
    total += item.price * item.qty;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <span>${item.name}</span>
      <div class="qty">
        <button onclick="changeQty('${item.name}',-1)">-</button>
        ${item.qty}
        <button onclick="changeQty('${item.name}',1)">+</button>
      </div>
    `;
    cartItems.appendChild(div);
  });

  totalSpan.textContent = total;
  cartCount.textContent = cart.reduce((s,i)=>s+i.qty,0);
}


function changeQty(name, change){
  const item = cart.find(i=>i.name===name);
  item.qty += change;
  if(item.qty <= 0){
    cart = cart.filter(i=>i.name!==name);
  }
  saveCart();
  updateCart();
}


function toggleCart(){
  cartDiv.classList.toggle("show");
}

/* CHECKOUT */
function openCheckout(){
  checkoutDiv.classList.add("show");
}

function closeCheckout(){
  checkoutDiv.classList.remove("show");
}

function placeOrder(e){
  e.preventDefault();
  alert("Order placed successfully 🎉");
  cart = [];
  saveCart();
  updateCart();
  closeCheckout();
  toggleCart();
}

/* DARK MODE */
function toggleDark(){
  document.body.classList.toggle("dark");
}


updateCart();
