let productos = [
  { id: 1, nombre: "Teclado", precio: 25000, categoria: "perifericos" },
  { id: 2, nombre: "Monitor", precio: 180000, categoria: "pantallas" },
];
try {
  let datos = localStorage.getItem("productos");
  if (datos) {
    productos = JSON.parse(datos);
  }
} catch (error) {
  console.log("Error al recuperar los productos");
}

function agregarProducto(nombre, precio, categoria) {
  if (nombre.trim() === "") {
    return "El nombre es obligatorio";
  }

  if (!Number.isFinite(precio) || precio <= 0) {
    return "El precio debe ser mayor a cero";
  }

  if (categoria.trim() === "") {
    return "La categoría es obligatoria";
  }
  let existe = productos.some(
    (producto) => producto.nombre.toLowerCase() === nombre.trim().toLowerCase(),
  );

  if (existe) {
    return "El producto ya existe";
  }
  let nuevoProducto = {
    id: Date.now(),
    nombre: nombre.trim(),
    precio: precio,
    categoria: categoria.trim(),
  };

  productos.push(nuevoProducto);

  return "Producto agregado correctamente";
}

function filtrarPorCategoria(categoria) {
  if (categoria === "todas") {
    return productos;
  }

  return productos.filter((producto) => producto.categoria === categoria);
}

function obtenerCategorias() {
  let categorias = productos.map((producto) => producto.categoria);

  return [...new Set(categorias)];
}

const formulario = document.getElementById("formProducto");
const mensaje = document.getElementById("mensaje");
const filtro = document.getElementById("filtroCategoria");
const tabla = document.getElementById("tablaProductos");

function mostrarProductos(lista) {
  tabla.innerHTML = "";
  lista.forEach((producto) => {
    let fila = tabla.insertRow();
    fila.insertCell().textContent = producto.nombre;
    fila.insertCell().textContent = producto.precio;
    fila.insertCell().textContent = producto.categoria;
  });
}
mostrarProductos(productos);

function mostrarCategorias() {
  filtro.innerHTML = '<option value="todas">Todas</option>';
  obtenerCategorias().forEach((categoria) => {
    let opcion = document.createElement("option");
    opcion.value = categoria;
    opcion.textContent = categoria;
    filtro.appendChild(opcion);
  });
}
mostrarCategorias();

filtro.addEventListener("change", () => {
  mostrarProductos(filtrarPorCategoria(filtro.value));
});

formulario.addEventListener("submit", (e) => {
  e.preventDefault();
  let nombre = document.getElementById("nombre").value;
  let precio = Number(document.getElementById("precio").value);
  let categoria = document.getElementById("categoria").value;
  let resultado = agregarProducto(nombre, precio, categoria);
  mensaje.textContent = resultado;
  if (resultado === "Producto agregado correctamente") {
    localStorage.setItem("productos", JSON.stringify(productos));
    mostrarProductos(productos);
    mostrarCategorias();
    formulario.reset();
  }
});