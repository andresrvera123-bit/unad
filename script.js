// Crear estudiante
function crearEstudiante(){

    let nombre =
    document.getElementById("nombre").value;

    if(nombre === ""){
        alert("Ingrese un nombre");
        return;
    }

    // Obtener estudiantes guardados
    let estudiantes =
    JSON.parse(localStorage.getItem("estudiantes")) || [];

    // Agregar nuevo estudiante
    estudiantes.push(nombre);

    // Guardar
    localStorage.setItem(
        "estudiantes",
        JSON.stringify(estudiantes)
    );

    mostrarEstudiantes();

    document.getElementById("nombre").value = "";
}

// Mostrar estudiantes
function mostrarEstudiantes(){

    let lista =
    document.getElementById("listaEstudiantes");

    if(!lista) return;

    lista.innerHTML = "";

    let estudiantes =
    JSON.parse(localStorage.getItem("estudiantes")) || [];

    estudiantes.forEach(nombre => {

        let boton =
        document.createElement("button");

        boton.innerText = nombre;

        boton.classList.add("boton-estudiante");

        boton.onclick = function(){

            localStorage.setItem(
                "estudianteActual",
                nombre
            );

            window.location.href =
            "estudiante.html";
        };

        lista.appendChild(boton);
    });
}

mostrarEstudiantes();

// Página estudiante
if(document.getElementById("tituloEstudiante")){

    let estudiante =
    localStorage.getItem("estudianteActual");

    document.getElementById("tituloEstudiante")
    .innerText = estudiante;

    document.getElementById("tituloNav")
    .innerText = estudiante;

    cargarInformacion();
}

// Guardar información
function guardarInformacion(){

    let estudiante =
    localStorage.getItem("estudianteActual");

    let texto =
    document.getElementById("textoEstudiante").value;

    let archivos =
    document.getElementById("archivoEstudiante").files;

    let datos =
    JSON.parse(localStorage.getItem(estudiante)) || [];

    let nuevaEntrada = {
        texto: texto,
        imagenes: [],
        documentos: []
    };

    // Archivos
    for(let i = 0; i < archivos.length; i++){

        let archivo = archivos[i];

        let url =
        URL.createObjectURL(archivo);

        if(archivo.type.startsWith("image/")){

            nuevaEntrada.imagenes.push(url);

        }else{

            nuevaEntrada.documentos.push({
                nombre: archivo.name,
                url: url
            });
        }
    }

    datos.push(nuevaEntrada);

    localStorage.setItem(
        estudiante,
        JSON.stringify(datos)
    );

    cargarInformacion();

    document.getElementById("textoEstudiante").value = "";

    document.getElementById("archivoEstudiante").value = "";
}

// Cargar información
function cargarInformacion(){

    let estudiante =
    localStorage.getItem("estudianteActual");

    let datos =
    JSON.parse(localStorage.getItem(estudiante)) || [];

    let contenedor =
    document.getElementById("contenidoEstudiante");

    if(!contenedor) return;

    contenedor.innerHTML = "";

    datos.forEach((item, index) => {

        let tarjeta =
        document.createElement("div");

        tarjeta.classList.add("tarjeta");

        // Texto
        let parrafo =
        document.createElement("p");

        parrafo.innerText = item.texto;

        tarjeta.appendChild(parrafo);

        // Editar texto
        let editar =
        document.createElement("button");

        editar.innerText = "Editar Texto";

        editar.onclick = function(){

            let nuevo =
            prompt(
                "Editar información",
                parrafo.innerText
            );

            if(nuevo !== null){

                item.texto = nuevo;

                localStorage.setItem(
                    estudiante,
                    JSON.stringify(datos)
                );

                cargarInformacion();
            }
        };

        tarjeta.appendChild(editar);

        // Imágenes
        item.imagenes.forEach((imgSrc, imgIndex) => {

            let contenedorImagen =
            document.createElement("div");

            let img =
            document.createElement("img");

            img.src = imgSrc;

            img.classList.add("imagen");

            img.onclick = function(){

                abrirImagen(imgSrc);
            };

            contenedorImagen.appendChild(img);

            // Botón abrir
            let abrir =
            document.createElement("button");

            abrir.innerText = "Ver Grande";

            abrir.onclick = function(){

                abrirImagen(imgSrc);
            };

            contenedorImagen.appendChild(abrir);

            // Botón eliminar
            let eliminar =
            document.createElement("button");

            eliminar.innerText =
            "Eliminar Imagen";

            eliminar.onclick = function(){

                item.imagenes.splice(imgIndex, 1);

                localStorage.setItem(
                    estudiante,
                    JSON.stringify(datos)
                );

                cargarInformacion();
            };

            contenedorImagen.appendChild(eliminar);

            tarjeta.appendChild(contenedorImagen);
        });

        // Documentos
        item.documentos.forEach((doc, docIndex) => {

            let enlace =
            document.createElement("a");

            enlace.href = doc.url;

            enlace.innerText =
            "📄 " + doc.nombre;

            enlace.target = "_blank";

            enlace.classList.add("documento");

            tarjeta.appendChild(enlace);

            // Eliminar documento
            let eliminarDoc =
            document.createElement("button");

            eliminarDoc.innerText =
            "Eliminar Documento";

            eliminarDoc.onclick = function(){

                item.documentos.splice(docIndex, 1);

                localStorage.setItem(
                    estudiante,
                    JSON.stringify(datos)
                );

                cargarInformacion();
            };

            tarjeta.appendChild(eliminarDoc);
        });

        contenedor.appendChild(tarjeta);
    });
}

// Modal imagen
function abrirImagen(src){

    document.getElementById("modalImagen")
    .style.display = "flex";

    document.getElementById("imagenGrande")
    .src = src;
}

function cerrarImagen(){

    document.getElementById("modalImagen")
    .style.display = "none";
}