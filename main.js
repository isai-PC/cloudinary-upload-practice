const cloudname = "dq63gma00";
const present = "APLICACIONES WEB";
const inpuntform = document.getElementById("inputfile");
const ver = document.getElementById("ver");
const image = document.getElementById("imagen");
const btnSubir = document.getElementById("btnSubir");
const txtSubir = document.getElementById("textoSubir");
const spin = document.getElementById("spinner");


const subirimg = () => {
    //obtener la imagen
    const foto = inpuntform.files[0];
    /* VALIDACION */
    if (!foto) {
        alert("seleccione una imagen");
        return;
    }
    if (!foto.type.startsWith("image/")) {
        alert("seleccione un formato de imagen");
        return;
    }
    btnSubir.disabled = true;//desactivar el boton
    txtSubir.textContent = "Subiendo...";
    spin.classList.remove("hidden"); //eliminar la clase hidden

    const formData = new FormData();
    formData.append("file", foto);
    formData.append("upload_preset", present);
    fetch(`https://api.cloudinary.com/v1_1/${cloudname}/image/upload`, {
        method: "POST",
        body: formData
    })
        .then(response => {
            if (!response.ok) {
                throw new Error("Error al subir la imagen");
            }
            return response.json();
        })

        .then(data => {
            alert("imagen subida");
            image.src = data.secure_url;
        })
        .catch(error => {
            console.error(error);
            alert("Error al subir la imagen");
        })
        .finally(() => {
            
            btnSubir.disabled = false;
            spin.classList.add("hidden"); //agregar la clase hidden
            txtSubir.textContent = "Subir";
        })
}



const previsualizar = () => {
    const foto = inpuntform.files[0];
    if (!foto) {
        alert("seleccione una imagen");
        //deshabilitar boton si no se subio la imagen
        btnSubir.disabled = true;
        return;
    }
    /* Validar si es una imagen */
    if (!foto.type.startsWith("image/")) {
        alert("seleccione un formato de imagen222");
        //deshabilitar boton si no se subio la imagen
        btnSubir.disabled = true;
        return;
    }
    //vacio el src de la imagen
    if (image.src !== "") {
        URL.revokeObjectURL(image.src);
    }

    btnSubir.disabled = false;
    image.src = URL.createObjectURL(foto);
}
