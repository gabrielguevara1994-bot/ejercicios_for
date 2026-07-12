function generarTablas(){
    let contenedor=document.getElementById("contenedorTabla")
    contenedor.innerHTML="<h1>PROBANDO<h1/>"
    let contenido="";
    for(let i=1;i<=10;i++){
        contenido=contenido+ "<p>" + "5x" +i+ "=" + (5*i) + "</p>"
    
        contenedor.innerHTML=contenido;
}
}

function generarTablas() {
    let contenedor = document.getElementById("cuerpoTabla");
    let numeroTabla = parseInt(document.getElementById("txtNumero").value);
    let titulo = document.querySelector(".dashboard-header h1");
    if (titulo) {
        titulo.innerText = "Tabla del " + numeroTabla;
    }

    let contenido = "";
        for (let i = 1; i <= 10; i++) {
            contenido += "<tr>" +
             "<td>" + numeroTabla + " × " + i + "</td>" +
             "<td>" + numeroTabla + "</td>" +
             "<td>" + i + "</td>" +
            "<td class='bold-result'>" + (numeroTabla * i) + "</td>" +
            "</tr>";
    
        contenedor.innerHTML = contenido;
    } 
}
