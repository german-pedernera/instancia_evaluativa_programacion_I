
// a. Crear un array de productos
const productos = [
    { id: 1, nombre: 'musculosa', precio: 5700, stock: 2 },
    { id: 2, nombre: 'buzo', precio: 11500, stock: 45 },
    { id: 3, nombre: 'bermudas', precio: 15560, stock: 4 },
    { id: 4, nombre: 'cinto', precio: 5322, stock: 36 },
    { id: 5, nombre: 'pantufla', precio: 8000, stock: 51 },
    { id: 6, nombre: 'bombacha', precio: 4336, stock: 3 },
    { id: 7, nombre: 'saco', precio: 18600, stock: 20 },
    { id: 8, nombre: 'pijama', precio: 12380, stock: 80 },
];

// b. Array / arreglo (vector) carrito vacío
let carrito = [];

// c.a. Agregar producto al carrito verificando stock
function agregarAlCarrito(idProducto) {//el parametro entra mediante un prompt, se tranforma mediante un parseint, dentro del switch (caso2)
    const producto = productos.find(p => p.id === idProducto); //el metodo find Nos permite recorrer un arreglo y devulve el PRIMER elemento que retornamos atrasves de una funcion flecha.

    if (producto) {
        if (producto.stock > 0) {
            carrito.push({ ...producto }); // atraves del metodo PUSH copia y carga el objeto del producto al array carrito
            producto.stock--; // Disminuye el stock
            console.log(`Agregado al carrito: ${producto.nombre}`);
            console.log(`Stock restante de ${producto.nombre}: ${producto.stock}`);
            alert(`Producto "${producto.nombre}" agregado al carrito.`); // ventana emergente en el navegador
        } else {
            alert("Producto sin stock disponible.");// ventana emergente en el navegador
        }
    } else {
        alert("Producto no encontrado.");// ventana emergente en el navegador
    }
}

// c.b. Eliminar último producto agregado
function eliminarUltimoProducto() {
    const productoEliminado = carrito.pop(); // elimina el ultima elemento que se encuentra dentro del array
    if (productoEliminado) {
        // Devolver el stock
        const productoOriginal = productos.find(p => p.id === productoEliminado.id);//el metodo find Nos permite recorrer un arreglo y devulve el PRIMER elemento que retornamos atrasves de una funcion flecha.
        if (productoOriginal) {
            productoOriginal.stock++;
            console.log(`Eliminado del carrito: ${productoEliminado.nombre}`);
            console.log(`Stock actualizado de ${productoOriginal.nombre}: ${productoOriginal.stock}`);
            alert(`Producto eliminado: ${productoEliminado.nombre}`);// ventana emergente en el navegador
        }
    } else {
        alert("El carrito está vacío.");// ventana emergente en el navegador
    }
}

// c.c. Mostrar productos y carrito
function mostrarProductos() {
    let mensaje = "Productos disponibles:\n";// variable de ambito local
    productos.forEach(p => { // atraves del metodo forEach recorremos el array de producto mostrando el contenido(ejemplo: el id - el nombre - el precio - el stock de todos los productos)
        mensaje += `${p.id}. ${p.nombre} - $${p.precio} - Stock: ${p.stock}\n`; // \n realizamos salto de linea
    }); // concatena mediante un acumulador (+=) los producto que tenemos en stock (vector producto)
    alert(mensaje);// ventana emergente en el navegador
}

function mostrarCarrito() {
    if (carrito.length === 0) {// atraves del metodo length, recorremos la longuitud del array
        alert("Carrito vacío.");// ventana emergente en el navegador
        return;
    }
    let mensaje = "Carrito:\n";
    carrito.forEach((item, index) => {// atraves del metodo forEach recorremos el array mostrando los productos cargados en el carrito de compra
        mensaje += `${index + 1}. ${item.nombre} - $${item.precio}\n`;
    });
    alert(mensaje);// ventana emergente en el navegador
}
// c.d. Calcular total a pagar
function calcularTotal() {
    const total = carrito.reduce((sum, item) => sum + item.precio, 0); // atraves del metodo reduce, acumulamos el total (precio) de los producto del carrito.
    alert(`Total a pagar: $${total}`);// ventana emergente en el navegador 
    console.log(`Total a pagar: $${total}`) // muestra  el total por consola
    return total;
}

// c.e. Filtrar productos según stock usando switch-case
function filtrarProductosPorStock(cantidad) {
    let mensaje = "";
    switch (true) {
        case (cantidad === 0):
            mensaje = "No hay productos con stock 0.";
            break;
        case (cantidad > 0 && cantidad <= 5):
            mensaje = "Productos con poco stock (1 a 5):\n";
            productos.filter(p => p.stock > 0 && p.stock <= 5).forEach(p => {
                mensaje += `${p.nombre} - Stock: ${p.stock}\n`;
            });// atraves del metodo filter, filtramos todo lo stock mayor a cero y menor o igual a 5, y al mismo tiempo atraves del metodo forEach, mostramos el producto y el stock que se encuentra dentro de ese rango.
            break;
        case (cantidad > 5 && cantidad <= 50):
            mensaje = "Productos con stock medio (5 a 50):\n";
            productos.filter(p => p.stock > 5 && p.stock <= 50).forEach(p => {
                mensaje += `${p.nombre} - Stock: ${p.stock}\n`;
            });// atraves del metodo filter, filtramos todo lo stock mayor a cero y menor o igual a 5, y al mismo tiempo atraves del metodo forEach, mostramos el producto y el stock que se encuentra dentro de ese rango.
            break;
        case (cantidad > 50):
            mensaje = "Productos con buen stock (>50):\n";
            productos.filter(p => p.stock > 50).forEach(p => {
                mensaje += `${p.nombre} - Stock: ${p.stock}\n`;
            });// atraves del metodo filter, filtramos todo lo stock mayor a 5, y al mismo tiempo atraves del metodo forEach, mostramos el producto y el stock que se encuentra dentro de ese rango.
            break;
        default:
            mensaje = "Cantidad no válida.";
    }
    alert(mensaje)// ventana emergente en el navegador ;
}

// d. Bucle do-while para comprar productos
let opcion;
do {
    opcion = prompt(
        "Seleccione una opción:\n" +
        "1. Ver productos\n" +
        "2. Agregar producto al carrito\n" +
        "3. Ver carrito\n" +
        "4. Eliminar último producto del carrito\n" +
        "5. Ver total a pagar \n" +
        "6. Filtrar productos por stock\n" +
        "7. Salir"
    );//atraves del prompt, mostramos opciones principales, conforme eleccion entra al paso siguiente en la condicion del switch, el cual se ejecutara el caso que corresponda, tanto el prompt y el switch se encuentra dentro de un bucle DO-WHILE

    switch (opcion) {
        case "1":
            mostrarProductos();
            break;
        case "2":
            const id = parseInt(prompt("Ingrese ID del producto a agregar:"));//atraves del parseInt, traformamo lo que ingresa mediante prompt, que es en forma de string.
            if (!isNaN(id)) {
                agregarAlCarrito(id);
            } else {
                alert("ID inválido.");
            }
            break;
        case "3":
            mostrarCarrito();
            break;
        case "4":
            eliminarUltimoProducto();
            break;
        case "5":
            calcularTotal();
            break;
        case "6":
            const cant = parseInt(prompt("Ingrese cantidad para filtrar por stock:"));
            if (!isNaN(cant)) {
                filtrarProductosPorStock(cant);
            } else {
                alert("Cantidad inválida.");
            }
            break;
        case "7":
            alert("Gracias por usar el carrito");
            break;
        default:
            alert("Opción inválida.");
    }

} while (opcion !== "7");
