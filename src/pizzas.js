
let precioPizza = 0;
let nombrePizza = "";


function seleccionarPizza(precio, nombre, elemento) {

    precioPizza = precio;
    nombrePizza = nombre;

    document.querySelectorAll(".pizza-card").forEach(card => {
        card.classList.remove("seleccionada");
    });

    elemento.classList.add("seleccionada");
}


function calcularTotal(){

    if (precioPizza === 0) {
        alert("Por favor selecciona una pizza");
        return;
    }

    let cantidad = document.getElementById("cantidad").value;

    if (cantidad <= 0 || isNaN(cantidad)) {
        alert("Por favor, ingresa una cantidad válida.");
        return;
    }

    cantidad = parseInt(cantidad);

    let extras = document.querySelectorAll('input[name="extra"]:checked');

    let precioExtras = 0;
    let listaExtras = "";

    extras.forEach(extra => {
        precioExtras += parseInt(extra.value);
        listaExtras += extra.parentElement.textContent.trim() + "<br>";
    });

    let total = (precioPizza * cantidad) + precioExtras;

    let resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <h2>🍕 Detalle de tu pedido:</h2>
        <p><strong>Pizza:</strong> ${nombrePizza}</p>
        <p><strong>Cantidad:</strong> ${cantidad}</p>
        <p><strong>Extras:</strong><br>${listaExtras || "Ninguno"}</p>
        <p><strong>Precio extras:</strong> $${precioExtras}</p>
        <h3>Total a pagar: $${total}</h3>
    `;

    resultado.classList.remove("mostrar");
    setTimeout(() => {
        resultado.classList.add("mostrar");
    }, 200);
}