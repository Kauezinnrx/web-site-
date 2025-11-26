// Atualiza o ano no footer
document.getElementById("year").textContent = new Date().getFullYear();

// ------------------ PRODUTOS ------------------
const products = [
  {id:1, name:'Caipirinha Clássica', price:24.90, img:'https://static.itdg.com.br/images/640-auto/8f75f49db5c72e830be29f5bfcfa2842/1caipirinha-c.png'},
  {id:2, name:'Mojito Refrescante', price:27.50, img:'https://static.itdg.com.br/images/640-auto/a13c9eb59f11eaac05a9355e897e3a9a/2mojito-c.png'},
  {id:3, name:'Margarita Tradicional', price:29.90, img:'https://static.itdg.com.br/images/640-auto/5eedbd3f2e61b41d5e2673afad373b13/3-margarita-c.png'},
  {id:4, name:'Piña Colada Cremosa', price:31.00, img:'https://static.itdg.com.br/images/640-auto/9e3a91dfcd4968264feb1d85b240a8a0/4-pinacolada-c.png'},
  {id:5, name:'Daiquiri de Morango', price:28.50, img:'https://static.itdg.com.br/images/640-auto/c3e3baf0e9c789a4d55c9b6b5a9f5c8f/5-daiquiri-morango-c.png'}
];

// Renderiza os produtos na tela
function renderProducts(){
  const grid = document.getElementById("grid");
  grid.innerHTML = "";

  products.forEach(p => {
    const el = document.createElement("div");
    el.className = "card";
    el.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <div style="margin-top:12px; display:flex; justify-content:space-between; align-items:center;">
        <b>R$ ${p.price.toFixed(2).replace('.', ',')}</b>
        <button class="btn" onclick="addToCart(${p.id})">Comprar</button>
      </div>
    `;
    grid.appendChild(el);
  });
}

renderProducts();

// ------------------ CARRINHO ------------------
let cart = [];

function addToCart(id){
  const product = products.find(p => p.id === id);
  let item = cart.find(i => i.id === id);

  if(item){
    item.qty++;
  } else {
    cart.push({id: product.id, name: product.name, price: product.price, qty: 1});
  }

  updateCartUI();
  openCart();
}

function updateCartUI(){
  const list = document.getElementById("cartList");
  const totalSpan = document.getElementById("totalPrice");
  const countSpan = document.getElementById("cartCount");

  list.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach(item => {
    total += item.price * item.qty;
    count += item.qty;

    const li = document.createElement("li");
    li.style.padding = "6px 0";
    li.textContent = `${item.qty}x ${item.name} — R$ ${(item.qty*item.price).toFixed(2).replace('.', ',')}`;
    list.appendChild(li);
  });

  totalSpan.textContent = total.toFixed(2).replace('.', ',');
  countSpan.textContent = count;
}

// ------------------ MODAIS ------------------
function openCart(){
  document.getElementById("overlay").style.display = "flex";
}

function closeCart(){
  document.getElementById("overlay").style.display = "none";
}

function proceedToCheckout(){
  closeCart();
  document.getElementById("overlayCheckout").style.display = "flex";
}

function closeCheckout(){
  document.getElementById("overlayCheckout").style.display = "none";
}

function confirmOrder(){
  alert("Pedido simulado realizado com sucesso!");
  cart = [];
  updateCartUI();
  closeCheckout();
}

// ------------------ SCROLL SUAVE ------------------
function scrollToSection(id){
  const section = document.getElementById(id);
  if(section){
    section.scrollIntoView({behavior:"smooth"});
  }
}

// Botão do hero "Comprar agora"
document.querySelector('.hero-btn').addEventListener("click", () => {
  scrollToSection("drinks");
});

// Menu "Nossos Drinks"
document.querySelector('a[href="#drinks"]').addEventListener("click", e => {
  e.preventDefault();
  scrollToSection("drinks");
});
