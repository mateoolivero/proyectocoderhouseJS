let nombre = prompt(
    "Bienvenido a Antici\n" +
    "Ingresa tu nombre para una atencion personalizada"
);

let accion = prompt(
    "En que te podemos ayudar " + nombre + "?\n" +
    "1) Quiero comprar.\n" +
    "2) Quiero solicitar informacion sobre envios.\n" +
    "3) Quiero salir."
);

let productos = [];
let precios = [];
let producto;


if (accion === "1"){
    alert("Comencemos la compra");
    let seguirComprando= true;

    while (seguirComprando) {
        let producto = prompt (
            "Que productos te gustaria agregar\n" +
            "1) Producto 1 $10000\n" +
            "2) Producto 2 $13000\n" +
            "3) Producto 3 $15000\n" +
            "4) Producto 4 $17500\n" +
            "5) Producto 5 $23000\n" +
            "0) Terminar compra"
        );
        if (producto === "1") {
        productos.push("Producto 1");
        precios.push(10000);
        alert("Agregaste Producto 1");
        }else if (producto === "2") {
        productos.push("Producto 2");
        precios.push(13000);
        alert("Agregaste Producto 2");
        }else if (producto === "3") {
        productos.push("Producto 3");
        precios.push(15000);
        alert("Agregaste Producto 3");
        }else if (producto === "4") {
        productos.push("Producto 4");
        precios.push(17000);
        alert("Agregaste Producto 4");
        }else if (producto === "5") {
        productos.push("Producto 5");
        precios.push(23000);
        alert("Agregaste Producto 5");
        }else if (producto === "0") {
        seguirComprando = false; 
        }
    }

    const total = precios.reduce((acc, n) => acc + n, 0);

    alert(
    "Tu carrito contiene: " +
    (productos.length ? productos.join(", ") : "ningún producto") +
    "\nTotal: $" + total
  );


};



