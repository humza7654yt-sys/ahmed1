let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = 0;

function addToCart(name, price){
let item = cart.find(p => p.name === name);
if(item){
item.qty++;
}else{
cart.push({name, price, qty:1});
}
saveCart();
renderCart();
}

function removeItem(name){
cart = cart.filter(p => p.name !== name);
saveCart();
renderCart();
}

function renderCart(){
let list = document.getElementById("cartItems");
list.innerHTML="";
total = 0;

cart.forEach(item=>{
total += item.price * item.qty;
let li = document.createElement("li");
li.innerHTML = `
${item.name} (x${item.qty}) - Rs ${item.price*item.qty}
<button class="remove" onclick="removeItem('${item.name}')">X</button>
`;
list.appendChild(li);
});

document.getElementById("total").innerText = total;
}

function saveCart(){
localStorage.setItem("cart", JSON.stringify(cart));
}

function sendWhatsApp(){
let msg = "Order Details:%0A";
cart.forEach(i=>{
msg += `${i.name} x${i.qty} = Rs ${i.price*i.qty}%0A`;
});
msg += `Total = Rs ${total}`;
window.open("https://wa.me/03123616419?text="+msg);
}

renderCart();