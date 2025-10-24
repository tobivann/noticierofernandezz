let boton = document.getElementById("miBoton");
let boton2 = document.getElementById("miBoton2");

let likes = 0;
let likes2 = 0;

boton.addEventListener("click", function() {
    likes++;
    boton.textContent = likes + " likes";
});

boton2.addEventListener("click", function() {
    likes2++;
    boton2.textContent = likes2 + " likes";
});

let btnContacto = document.getElementById("btnContacto");
let modal = document.getElementById("modalContacto");
let cerrarModal = document.getElementById("cerrarModal");
let enviarMensaje = document.getElementById("enviarMensaje");

btnContacto.addEventListener("click", () => {
    modal.style.display = "flex";
});

cerrarModal.addEventListener("click", () => {
    modal.style.display = "none";
});

enviarMensaje.addEventListener("click", () => {
    let texto = document.getElementById("mensaje").value;
    alert("Tu mensaje fue enviado:\n\n" + texto);
    modal.style.display = "none";
});
