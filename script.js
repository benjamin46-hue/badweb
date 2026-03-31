/* COOKIESS* */


function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
  return null;
}
function acceptCookies() {
 
  document.cookie = "acceptedCookies=true; max-age=" + 60*60*24*30 + "; path=/";
  document.getElementById("cookieMessage").style.display = "none";
}
window.onload = function() {
  if (getCookie("acceptedCookies") !== "true") {
    document.getElementById("cookieMessage").style.display = "block";
  } else {
    document.getElementById("cookieMessage").style.display = "none";
  }
}

/* COOKIESS* */

/* biografia* */


function openBio2(event) {
  event.preventDefault();
  document.getElementById("modal2").style.display = "block";
  document.getElementById("overlay2").style.display = "block";
}

function closeModal2() {
  document.getElementById("modal2").style.display = "none";
  document.getElementById("overlay2").style.display = "none";
}


/* biografia* */

/* HAMBURGUESA* */

function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.style.display = menu.style.display === "flex" ? "none" : "flex";
}



/* HAMBURGUESA* */



/* CARRITO* */


let cart = []; 

function addToCart(nombre, precio, autor, imagen) {
  cart.push({
    nombre: nombre,
    precio: precio,
    autor: autor,
    imagen: imagen
  });

  
}
function showCart() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = "<li>El carrito está vacío</li>";
    cartTotal.textContent = ""; 
  } else {
    let total = 0;

    cart.forEach((item, index) => {
      total += item.precio; 

      const li = document.createElement("li");
      li.classList.add("cart-item");

      li.innerHTML = `
        <img src="${item.imagen}">
        <div class="cart-info">
          <span class="nombre">${item.nombre}</span>
          <span class="autor">Autor: ${item.autor}</span>
          <span class="precio">$${item.precio.toFixed(2)}</span>
        </div>

        <button class="delete-btn" onclick="removeFromCart(${index})">
          <i class="fa-solid fa-trash"></i>
        </button>
      `;

      cartItems.appendChild(li);
    });

    
    cartTotal.textContent = "Total: $" + total.toFixed(2);
  }

  document.getElementById("cartModal").style.display = "block";
  document.getElementById("overlay").style.display = "block";
}




function closeCart() {
  document.getElementById("cartModal").style.display = "none";
  document.getElementById("overlay").style.display = "none";
}

function removeFromCart(index) {
  cart.splice(index, 1);   
  showCart();             
}



/* CARRITO* */

/* CARRITO* */













