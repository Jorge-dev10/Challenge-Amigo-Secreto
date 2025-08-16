// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = []; //almacenar los nombres de los amigos

// Funcion para agregar un nuevo amigo
function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim(); //trim elimina los espacios antes o despues del texto, por otro lado evitamos textos vacios con espaciados 

    if (nombre === "") {
        alert("Por favor ingrese un nombre válido.");
        return;
    }

    amigos.push(nombre);
    input.value = "";
    actualizarLista();
}

// Funcion para actualizar la lista de amigos
function actualizarLista() {
    const lista = document.getElementById("listaAmigos");
    // Limpia el contenido actual
    lista.innerHTML = "";

    // Recorre el array y crea <li> por cada nombre
    amigos.forEach((amigo) => { //forEach recorre todos los elementos del array
        const li = document.createElement("li"); //const valor constante 
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

// F.sortear un amigo
function sortearAmigo() {
    const resultadoLista = document.getElementById("resultado");
    const lista = document.getElementById("listaAmigos");

    if (amigos.length === 0) {
        resultadoLista.innerHTML = "<p>Agrega al menos un amigo</p>";
        return;
    }

    const indice = Math.floor(Math.random() * amigos.length);
    const amigoSeleccionado = amigos[indice];

    // Eliminamos el nombre sorteado del array
    amigos.splice(indice, 1);//elima un nombre del array de amigos comenzando en la posición indice
    // Limpiar completamente la lista de amigos del HTML
    lista.innerHTML = "";
    // Mostrar sólo el resultado del sorteo
    resultadoLista.innerHTML = `<p>El amigo secreto sorteado es: <strong>${amigoSeleccionado}</strong></p>`;
}