// Obtener elementos del HTML
const cartList = document.getElementById('cartList');
const totalPriceEl = document.getElementById('totalPrice');

// Función para mostrar el carrito
function mostrarCarrito() {
  if (!cartList || !totalPriceEl) return;
  
  // Leer carrito de localStorage
  let carrito: any[] = [];
  const carritoGuardado = localStorage.getItem('cart');
  if (carritoGuardado) {
    carrito = JSON.parse(carritoGuardado);
  }
  
  // Si está vacío
  if (carrito.length === 0) {
    cartList.innerHTML = '<p>El carrito está vacío</p>';
    totalPriceEl.textContent = '0';
    return;
  }
  
  // Mostrar cada item
  let html = '';
  let total = 0;
  
  for (let i = 0; i < carrito.length; i++) {
    const item = carrito[i];
    const subtotal = item.product.price * item.quantity;
    total = total + subtotal;
    
    html += '<div>';
    html += '<h4>' + item.product.name + '</h4>';
    html += '<img src="' + item.product.image + '" alt="' + item.product.name + '" style="width: 200px; height: auto;">';
    html += '<p>Precio: $' + item.product.price + '</p>';
    html += '<p>Cantidad: ' + item.quantity + '</p>';
    html += '<p>Subtotal: $' + subtotal + '</p>';
    html += '</div>';
  }
  
  cartList.innerHTML = html;
  totalPriceEl.textContent = total.toString();
}

// Iniciar
mostrarCarrito();