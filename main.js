//Crea un arreglo de objetos con al menos 5 productos, 
// cada uno con las propiedades nombre, precio y categoría

const productos = [
    {nombreProducto:"Almohada", 
        precioProducto: 150,
        categoríaProducto:"Dormitorio", 
        disponibilidad: true},

    {nombreProducto:"Alfombra para Baño", 
        precioProducto: 79, 
        categoríaProducto:"Baño", 
        disponibilidad: false},

    {nombreProducto:"Cubrecama 2 plazas",
        precioProducto: 480,
        categoríaProducto:"Dormitorio",
        disponibilidad:true},

    {nombreProducto:"Cucharón de silicona",
        precioProducto: 40,
        categoríaProducto:"Cocina",
        disponibilidad:true},

    {nombreProducto:"Sartén de acero inoxidable",
        precioProducto: 290,
        categoríaProducto:"Cocina",
        disponibilidad:true}
];

//Usa filter() para obtener los productos que cuesten menos de $100.

const productosMenosDe100 = productos.filter (producto => producto.precioProducto < 100);
console.log(`Productos con precio menor a 100$:`);
console.log(productosMenosDe100);

//Usa map() para generar un nuevo arreglo que contenga solo los nombres de los productos.
const nombreProductosMenosde100 = productosMenosDe100.map(producto => producto.nombreProducto);
console.log("Los productos que cuestan menos de 100$ son:");
console.log(nombreProductosMenosde100);

// Incluye alguno de los métodos faltantes (reduce, some, every, includes, etc.) con algún 
// caso de uso en este ejemplo, usa tu creatividad.

//Evaluar si todos los productos están disponibles.
if (productos.every((producto) => {return producto.disponible === true})) {
    console.log("Todos los productos están disponibles")
}    else{
        console.log("Algunos productos no están disponibles...")
}

//Mostrar al usuario el total de su compra
costoInicial = 0;
const productosParaComprar = productos.filter(producto => {return producto.categoríaProducto === "Cocina"})
.reduce((acumulador, elemento) => {return acumulador + elemento.precioProducto}, costoInicial);
console.log("El costo total de los productos que comprará es:");
console.log(productosParaComprar);

