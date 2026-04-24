function generarTablas() {
    let contenedor = document.getElementById("contenedorTabla");
    contenedor.innerHTML = "<h1/>PROBANDO</h1>";
    let contenedo ="";
    for (let i = 1; i < 10; i++) {
        contenedo=contenedo + "<p>" + "5 x " + i + " = " + (3*1) + "</p>"
        
    }
    contenedor.innerHTML =contenedo;
}