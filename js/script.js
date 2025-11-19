console.log("Sitio cargado correctamente 🚀");

document.addEventListener("DOMContentLoaded", function() {

    const form = document.querySelector("form");

    form.addEventListener("submit", function(event) {
        event.preventDefault();
        alert("¡Gracias por tu mensaje!");
    });
    console.log("Hola Soy Heidi en la tarea de Cris");

document.addEventListener("DOMContentLoaded", () => {
    const titulo = document.querySelector("h1");
    if(titulo){
        titulo.addEventListener("click", () => {
            alert("¡Hiciste clic en el título! 😊");
        });
    }
});


});