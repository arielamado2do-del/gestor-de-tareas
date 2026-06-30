let tareas = []

const tarealist = document.getElementById("tareaslist");
const guardado = localStorage.getItem("tareaG");
const resultado = document.getElementById("resultado");
const tareasP = document.getElementById("tareasP");

if(guardado) {
    tareas= JSON.parse(guardado);
}




function recuperardatos() {
      if (!tarealist) return; 
    tarealist.innerHTML = "";
    tareas.forEach(function(tarea) {
        const art = document.createElement("article");
        const boton = document.createElement("button");
        const botonE = document.createElement("button");
       
        const nombre = document.createElement("h3");
const desc = document.createElement("p");
const cat = document.createElement("p");
        
        
     boton.onclick= function() {
tarea.completada=true;
if (tarea.completada===true) {
    boton.textContent="✔";
}
localStorage.setItem(
    "tareaG",
    JSON.stringify(tareas)
)
clasificar();
}

botonE.onclick = function() {

    tareas = tareas.filter(function(t) {
        return t !== tarea;
    });

    localStorage.setItem(
        "tareaG",
        JSON.stringify(tareas)
    );

    recuperardatos();
}

botonE.textContent="Eliminar";
botonE.style.backgroundColor="#bd7d7d";
botonE.style.paddingRight="50px";
botonE.style.position="absolute";
botonE.style.top="90px";
botonE.style.right="10px";



nombre.textContent=tarea.nombre;
desc.textContent=tarea.desc;
cat.textContent=tarea.cat;
art.appendChild(boton);
art.appendChild(botonE);
if (tarea.completada===true) {
    boton.textContent="✔";
}
art.appendChild(nombre);
   art.appendChild(desc);   
   art.appendChild(cat); 
    tarealist.appendChild(art);
    })

   
}
   


if (tarealist) { 
    recuperardatos();
}
if (tareasP) { 
    clasificar();
}











function clasificar() {

    if(!tareasP){
        return;
    }

    tareas.forEach(function(tarea){

        if(tarea.completada===false){

            const article = document.createElement("article");

            article.innerHTML =
            "<h3>" + tarea.nombre + "</h3>" +
            "<p>" + tarea.desc + "</p>" +
             "<p>" + tarea.cat + "</p>";

            tareasP.appendChild(article);
        }
    });

}

function enviartarea(event) {
    const name = document.getElementById("name").value;
    const desc = document.getElementById("desc").value;
    const cat = document.getElementById("categoria").value;
    const article= document.createElement("article");
if(!name || !desc || !cat) return;

if(name==="") {
    
    event.preventDefault()
resultado.textContent="Por favor escribe una tarea";
return;
}
else {

    tareas.push({
        nombre:name,
        desc:desc,
        cat:cat,
        completada:false
    })
    localStorage.setItem(
        "tareaG",
        JSON.stringify(tareas)
    )
      recuperardatos();
        clasificar();
    article.innerHTML = "<h3>" + name + "</h3>" +  "<p>" + desc + "</p>" + "<p>" + cat + "</p>";
    tarealist.appendChild(article);
    name.value="";
    desc.value="";
}
}