import { getProducts, getCategories } from '../../../data/data';

// Obtener datos
const productos = getProducts();
const categorias = getCategories();

// Obtener elementos del HTML
const lista = document.getElementById('productsList'); // para mostrar los productos  ( el div donde se renderizan los productos)
const buscador = document.getElementById('searchInput') as HTMLInputElement; // busca productos por nombre ( el input para la búsqueda por nombre)
const filtros = document.getElementById('categoriesFilter'); //para buscar por medio de los botones ( el div donde van los botones de categorías )

// Función para mostrar productos
function mostrarProductos(listaProd: any[]) {
  if (!lista) return;
  
  let html = '';
  for (let i = 0; i < listaProd.length; i++) {
    const p = listaProd[i];
    html += '<div>';
    html += '<h3>' + p.name + '</h3>';
    html += '<img src="' + p.image + '" alt="' + p.name + '" style="width: 200px; height: auto;">';
    html += '<p>Precio: $' + p.price + '</p>';
    html += '<button onclick="agregarAlCarrito(' + p.id + ')">Agregar</button>';
    html += '</div>';
  }
  lista.innerHTML = html;
}

// Función para mostrar botones de categorías
function mostrarCategorias() {
  if (!filtros) return;
  
  let html = '';
  for (let i = 0; i < categorias.length; i++) {
    const c = categorias[i];
    html += '<button onclick="filtrarPorCategoria(' + c.id + ')">' + c.name + '</button> ';
  }
  html += '<button onclick="mostrarTodos()">Todos</button>';
  filtros.innerHTML = html;
}

// Filtrar por categoría
function filtrarPorCategoria(id: number) {
  const resultado: any[] = [];
  for (let i = 0; i < productos.length; i++) {
    if (productos[i].categoryId === id) {
      resultado.push(productos[i]);
    }
  }
  mostrarProductos(resultado);
}

// Mostrar todos
function mostrarTodos() {
  mostrarProductos(productos);
}

// Búsqueda por nombre
if (buscador) {
  buscador.addEventListener('input', (e: any) => {
    const texto = (e.target as HTMLInputElement).value.toLowerCase();
    const resultado: any[] = [];
    for (let i = 0; i < productos.length; i++) {
      if (productos[i].name.toLowerCase().includes(texto)) {
        resultado.push(productos[i]);
      }
    }
    mostrarProductos(resultado);
  });
}

// Agregar al carrito (guarda en localStorage)
function agregarAlCarrito(id: number) {
  // Buscar el producto
  let productoEncontrado: any = null;
  for (let i = 0; i < productos.length; i++) {
    if (productos[i].id === id) {
      productoEncontrado = productos[i];
      break;
    }
  }
  
  if (!productoEncontrado) return;
  
  // Leer carrito actual
  let carrito: any[] = [];
  const carritoGuardado = localStorage.getItem('cart');
  if (carritoGuardado) {
    carrito = JSON.parse(carritoGuardado);
  }
  
  // Verificar si ya está en el carrito
  let yaExiste = false;
  for (let i = 0; i < carrito.length; i++) {
    if (carrito[i].product.id === id) {
      carrito[i].quantity = carrito[i].quantity + 1;
      yaExiste = true;
      break;
    }
  }
  
  // Si no existe, agregarlo nuevo
  if (!yaExiste) {
    carrito.push({
      product: productoEncontrado,
      quantity: 1
    });
  }
  
  // Guardar en localStorage
  localStorage.setItem('cart', JSON.stringify(carrito));
  
  // Avisar al usuario
  alert('Agregado: ' + productoEncontrado.name);
}

// Hacer las funciones globales para que el HTML las encuentre
(window as any).agregarAlCarrito = agregarAlCarrito;
(window as any).filtrarPorCategoria = filtrarPorCategoria;
(window as any).mostrarTodos = mostrarTodos;

// Iniciar
mostrarCategorias();
mostrarProductos(productos);
