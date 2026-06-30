let tareas = JSON.parse(localStorage.getItem("tareaG")) || [];

const tareasC = document.getElementById("tareasC");

function clasificar2() {
   
    tareas.forEach(function(tarea){
        if(tarea.completada === true) {

            const article = document.createElement("article");

            article.innerHTML =
                "<h3>" + tarea.nombre + "</h3>" +
                "<p>" + tarea.desc + "</p>"+
             "<p>" + tarea.cat + "</p>";;

            tareasC.appendChild(article);
        }
    });
}

clasificar2();