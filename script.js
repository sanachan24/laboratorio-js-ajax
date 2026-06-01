window.onload = function () {

    // AJAX 1
    document.getElementById("url").value = window.location.href;
};


// EJERCICIO JS 1

function verificarPalindromo() {

    let texto = prompt("Ingrese una palabra o frase:");

    texto = texto.toLowerCase().replace(/\s/g, "");

    let invertido = texto.split("").reverse().join("");

    if (texto === invertido) {
        alert("La cadena es un palíndromo.");
    } else {
        alert("La cadena NO es un palíndromo.");
    }
}


// EJERCICIO JS 2

function numeroMayor() {

    let num1 = parseFloat(prompt("Ingrese el primer número"));
    let num2 = parseFloat(prompt("Ingrese el segundo número"));

    if (num1 > num2) {
        alert("El número mayor es: " + num1);
    }
    else if (num2 > num1) {
        alert("El número mayor es: " + num2);
    }
    else {
        alert("Los números son iguales");
    }
}


// EJERCICIO JS 3

function mostrarVocales() {

    let frase = prompt("Ingrese una frase:");

    let resultado = "";

    for (let letra of frase.toLowerCase()) {

        if ("aeiou".includes(letra)) {
            resultado += letra + " ";
        }
    }

    alert("Vocales encontradas: " + resultado);
}


// EJERCICIO JS 4

function contarVocales() {

    let frase = prompt("Ingrese una frase:")
        .toLowerCase();

    let a = 0;
    let e = 0;
    let i = 0;
    let o = 0;
    let u = 0;

    for (let letra of frase) {

        switch (letra) {

            case 'a':
                a++;
                break;

            case 'e':
                e++;
                break;

            case 'i':
                i++;
                break;

            case 'o':
                o++;
                break;

            case 'u':
                u++;
                break;
        }
    }

    alert(
        "Cantidad de vocales\n\n" +
        "A: " + a + "\n" +
        "E: " + e + "\n" +
        "I: " + i + "\n" +
        "O: " + o + "\n" +
        "U: " + u
    );
}



// AJAX

function mostrarContenido() {

    let url = document.getElementById("url").value;

    let peticion = new XMLHttpRequest();

    peticion.onreadystatechange = function () {

        let estado = "";

        switch (peticion.readyState) {

            case 0:
                estado = "No inicializada";
                break;

            case 1:
                estado = "Conexión establecida";
                break;

            case 2:
                estado = "Petición recibida";
                break;

            case 3:
                estado = "Procesando respuesta";
                break;

            case 4:
                estado = "Completada";
                break;
        }

        // AJAX 3
        document.getElementById("estados").innerHTML = estado;

        if (peticion.readyState === 4) {

            // AJAX 2
            document.getElementById("contenidos").textContent =
                peticion.responseText;

            // AJAX 4
            document.getElementById("cabeceras").textContent =
                peticion.getAllResponseHeaders();

            // AJAX 5
            document.getElementById("codigo").textContent =
                peticion.status + " " + peticion.statusText;
        }
    };

    peticion.open("GET", url, true);

    peticion.send();
}