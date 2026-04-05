let dato1 = prompt("Ingresa el primer número:");
let dato2 = prompt("Ingresa el segundo número:");
let dato3 = prompt("Ingresa el tercer número:");

let n1 = Number(dato1);
let n2 = Number(dato2);
let n3 = Number(dato3);

let pantalla = document.getElementById("resultado");

if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
    pantalla.innerHTML = "<h3>Error: Debes ingresar solo números.</h3>";
    console.log("Error: Datos no numéricos.");
} else if (n1 === n2 && n2 === n3) {
    let mensaje = "Los números son iguales: " + n1 + ", " + n2 + ", " + n3;
    pantalla.innerHTML = "<h3>" + mensaje + "</h3>";
    console.log(mensaje);
} else {
    let mayor, centro, menor;

    if (n1 >= n2 && n1 >= n3) {
        mayor = n1;
        if (n2 >= n3) {
            centro = n2;
            menor = n3;
        } else {
            centro = n3;
            menor = n2;
        }
    } else if (n2 >= n1 && n2 >= n3) {
        mayor = n2;
        if (n1 >= n3) {
            centro = n1;
            menor = n3;
        } else {
            centro = n3;
            menor = n1;
        }
    } else {
        mayor = n3;
        if (n1 >= n2) {
            centro = n1;
            menor = n2;
        } else {
            centro = n2;
            menor = n1;
        }
    }

    let resultadoMayorMenor = mayor + ", " + centro + ", " + menor;
    let resultadoMenorMayor = menor + ", " + centro + ", " + mayor;

    console.log(resultadoMayorMenor);
    console.log(resultadoMenorMayor);

    pantalla.innerHTML = `
        <p><strong>Mayor a menor:</strong> ${resultadoMayorMenor}</p>
        <p><strong>Menor a mayor:</strong> ${resultadoMenorMayor}</p>
    `;
}
