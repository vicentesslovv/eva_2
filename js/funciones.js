let inventario = [];

inventario.push(new Producto("BLP-01", "Monstera Deliciosa", 15000, 10, "Plantas", "Riego semanal", "Todo el año", "Disponible", "Pasillo 1", "Semisombra"));
inventario.push(new Producto("BLP-02", "Sustrato Premium", 5000, 50, "Insumos", "Mantener seco", "Todo el año", "Disponible", "Bodega A", "Interior"));

function listarProductos() {
    let filas = "";
    let suma = 0;

    for (let i = 0; i < inventario.length; i++) {
        let prod = inventario[i];
        suma += parseFloat(prod.precio); 

        filas += `
            <tr>
                <td>${prod.codigo}</td>
                <td>${prod.nombre}</td>
                <td>$ ${prod.precio}</td>
                <td>${prod.stock}</td>
                <td>${prod.categoria}</td>
                <td>${prod.cuidados}</td>
                <td>${prod.temporada}</td>
                <td>${prod.disponibilidad}</td>
                <td>${prod.ubicacion}</td>
                <td>${prod.luz}</td>
            </tr>
        `;
    }
    
    document.getElementById('tabla-datos').innerHTML = filas;

    let cantidad = inventario.length;
    let promedio = cantidad > 0 ? (suma / cantidad) : 0;
    
    document.getElementById('gen-cantidad').innerText = cantidad;
    document.getElementById('gen-suma').innerText = suma.toFixed(2);
    document.getElementById('gen-prom').innerText = promedio.toFixed(2);
}

function registrarProducto() {
    let c = document.getElementById('txt_cod').value;
    let n = document.getElementById('txt_nom').value;
    let p = document.getElementById('txt_pre').value;
    let s = document.getElementById('txt_sto').value;
    let cat = document.getElementById('cbo_cat').value;
    let cui = document.getElementById('txt_cui').value;
    let tem = document.getElementById('cbo_tem').value;
    
    let dis = "";
    if(document.getElementById('op_dis1').checked == true) dis = "Disponible";
    else dis = "Agotado";

    let ubi = document.getElementById('txt_ubi').value;
    let luz = document.getElementById('cbo_luz').value;

    let errores = "";

    if (c.trim().length == 0) errores += "El código no debe quedar en blanco.<br>";
    if (n.trim().length == 0) errores += "El nombre no debe quedar en blanco.<br>";
    if (p.trim().length == 0 || Number(p) <= 0) errores += "Ingrese un precio válido.<br>";
    if (cat.trim().length == 0) errores += "Seleccione una categoría.<br>";

    for (let i = 0; i < inventario.length; i++) {
        if (inventario[i].codigo === c) {
            errores += `El código ${c} ya existe. Ingrese uno diferente.<br>`;
            break;
        }
    }

    if (errores !== "") {
        mostrarMensaje(errores, "danger");
    } else {
        let nuevoProd = new Producto(c, n, p, s, cat, cui, tem, dis, ubi, luz);
        inventario.push(nuevoProd);
        mostrarMensaje("¡Artículo registrado correctamente!", "success");
        limpiarCampos();
        listarProductos();
    }
}

function consultarProducto() {
    let c = document.getElementById('txt_cod').value;
    if (c.trim().length == 0) {
        mostrarMensaje("Digite un código para consultar.", "warning");
        return;
    }

    let sw = 0;
    for (let i = 0; i < inventario.length; i++) {
        if (inventario[i].codigo === c) {
            sw = 1;
            document.getElementById('txt_nom').value = inventario[i].nombre;
            document.getElementById('txt_pre').value = inventario[i].precio;
            document.getElementById('txt_sto').value = inventario[i].stock;
            document.getElementById('cbo_cat').value = inventario[i].categoria;
            document.getElementById('txt_cui').value = inventario[i].cuidados;
            document.getElementById('cbo_tem').value = inventario[i].temporada;
            
            if(inventario[i].disponibilidad === "Disponible") document.getElementById('op_dis1').checked = true;
            else document.getElementById('op_dis2').checked = true;

            document.getElementById('txt_ubi').value = inventario[i].ubicacion;
            document.getElementById('cbo_luz').value = inventario[i].luz;
            break;
        }
    }

    if (sw === 0) {
        mostrarMensaje("Artículo no encontrado. Puede registrarlo.", "warning");
        limpiarCamposSinCodigo();
    } else {
        mostrarMensaje(`Artículo ${c} encontrado. Puede modificar o eliminar.`, "success");
    }
}

function modificarProducto() {
    let c = document.getElementById('txt_cod').value;
    if (c.trim().length == 0) {
        mostrarMensaje("Debe digitar el código a modificar.", "warning");
        return;
    }

    let sw = 0;
    for (let i = 0; i < inventario.length; i++) {
        if (inventario[i].codigo === c) {
            let respuesta = confirm(`¿Está seguro de querer modificar los datos del artículo ${c}?`);
            if (respuesta == true) {
                sw = 1;
                inventario[i].nombre = document.getElementById('txt_nom').value;
                inventario[i].precio = document.getElementById('txt_pre').value;
                inventario[i].stock = document.getElementById('txt_sto').value;
                inventario[i].categoria = document.getElementById('cbo_cat').value;
                inventario[i].cuidados = document.getElementById('txt_cui').value;
                inventario[i].temporada = document.getElementById('cbo_tem').value;
                
                if(document.getElementById('op_dis1').checked == true) inventario[i].disponibilidad = "Disponible";
                else inventario[i].disponibilidad = "Agotado";

                inventario[i].ubicacion = document.getElementById('txt_ubi').value;
                inventario[i].luz = document.getElementById('cbo_luz').value;
            } else {
                sw = 2; 
            }
            break;
        }
    }

    if (sw === 0) mostrarMensaje("Artículo no encontrado. Imposible modificar.", "danger");
    else if (sw === 1) {
        mostrarMensaje("Datos modificados correctamente.", "success");
        limpiarCampos();
        listarProductos();
    }
}

function eliminarProducto() {
    let c = document.getElementById('txt_cod').value;
    if (c.trim().length == 0) {
        mostrarMensaje("Debe digitar el código a eliminar.", "warning");
        return;
    }

    let sw = 0;
    for (let i = 0; i < inventario.length; i++) {
        if (inventario[i].codigo === c) {
            let respuesta = confirm(`¿Está seguro de querer eliminar el artículo ${c}?`);
            if (respuesta == true) {
                sw = 1;
                inventario.splice(i, 1); 
            } else {
                sw = 2;
            }
            break;
        }
    }

    if (sw === 0) mostrarMensaje("El código no existe. Imposible eliminar.", "warning");
    else if (sw === 1) {
        mostrarMensaje(`Artículo ${c} eliminado correctamente.`, "success");
        limpiarCampos();
        listarProductos();
    }
}


function mostrarMensaje(texto, tipo) {
    let msg = `
    <div class="alert alert-${tipo} alert-dismissible fade show mt-3" role="alert">
        <strong>Notificación:</strong> ${texto}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>`;
    document.getElementById('mensajes').innerHTML = msg;
}

function limpiarCampos() {
    document.getElementById('txt_cod').value = "";
    limpiarCamposSinCodigo();
}

function limpiarCamposSinCodigo() {
    document.getElementById('txt_nom').value = "";
    document.getElementById('txt_pre').value = "";
    document.getElementById('txt_sto').value = "";
    document.getElementById('cbo_cat').value = "";
    document.getElementById('txt_cui').value = "";
    document.getElementById('cbo_tem').value = "";
    document.getElementById('op_dis1').checked = true;
    document.getElementById('txt_ubi').value = "";
    document.getElementById('cbo_luz').value = "";
}