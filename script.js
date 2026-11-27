//1. Solicitar un numero por prompt y lo valida.
function pedirNumero(etiqueta) {
    while(true) {
        const entrada = prompt(`Ingresa el ${etiqueta} número:`);

        if(entrada === null) return null; //en caso de que el usuario cancelé

        const texto = entrada.trim();
        const numero = Number (texto);

        //Number("") da 0, por eso se revisa que el texto no esté vacío
        if (texto !== "" && !Number.isNaN(numero) && Number.isFinite(numero)) {
            return numero;
        }
        alert("Número inválido, porfavor ingresa un número entero.");
    }
}

//Proceso de comparación: identificar el número mayor, centro y menor.
function analizarNumeros(a, b, c) {
    let mayor, medio, menor;

    if (a >= b && a >= c) {
        mayor = a;
        if (b >= c) { medio = b; menor = c; }
        else { medio = c; menor = b; }
    } else if (b >= a && b >= c) {
        mayor = b;
        if (a >= c) { medio = a; menor = c; }
        else { medio = c; menor = a; }
    } else {
        mayor = c;
        if (a >= b) { medio = a; menor = b; }
        else { medio = b; menor = a; }
    }

    return {
        mayor,
        medio,
        menor,
        todosIguales: a === b && b === c,
    };
}

//Mensaje en DOM y en la consola
function mostrar(texto) {
    console.log(texto);
    const salida = document.getElementById("resultado");
    if (salida) {
        const p = document.createElement("p");
        p.textContent = texto;
        salida.appendChild(p);
    }
}

function main () {
    const num1 = pedirNumero("primero");
    if (num1 === null) return mostrar("Operación cancelada.");
    const num2 = pedirNumero("segundo");
    if (num2 === null) return mostrar("Operación cancelada.");
    const num3 = pedirNumero("tercero");
    if (num3 === null) return mostrar("Operación cancelada.");

    const { mayor, medio, menor, todosIguales } = analizarNumeros(num1, num2, num3);

    mostrar(`Números ingresados: ${num1}, ${num2}, ${num3}`);
    mostrar(`Mayor: ${mayor} | Centro: ${medio} | Menor: ${menor}`);

    if (todosIguales) {
        mostrar("Los números son iguales.");
        return;
    }

    mostrar(`De mayor a menor: ${mayor}, ${medio}, ${menor}`);
    mostrar(`De menor a mayor: ${menor}, ${medio}, ${mayor}`);
}

if (typeof window !== "undefined") {
    main();
} else {
    module.exports = {analizarNumeros};
}