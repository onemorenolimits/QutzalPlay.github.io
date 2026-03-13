document.addEventListener("DOMContentLoaded", () => {
    function limpiarEstadoPago() {
    const estadoPago = document.getElementById("estadoPago");
    if (estadoPago) {
        estadoPago.textContent = "";
    }
}

    document.querySelectorAll(".btn-pago").forEach(btn => {
    btn.addEventListener("click", () => {
        const metodo = btn.dataset.metodo;
        const estadoPago = document.getElementById("estadoPago");

        // Limpia antes de mostrar
        estadoPago.textContent = "";

        let mensaje = "Procesando pago...";

        if (metodo === "transferencia") {
            mensaje = "Esperando transferencia SPEI...";
        } else if (metodo === "efectivo") {
            mensaje = "Generando ficha de pago...";
        }

        estadoPago.textContent = mensaje;

        setTimeout(() => {
            estadoPago.textContent = "✅ Pago aprobado (" + metodo + ")";

            setTimeout(() => {
                mostrar("descarga");
                simularDescarga();
            }, 1000);

        }, 1500);
    });
});



    const secciones = {
        paquetes: document.getElementById("paquetes"),
        instalacion: document.getElementById("instalacion"),
        pago: document.getElementById("pago"),
        descarga: document.getElementById("descarga")
    };

    let paqueteElegido = "";

    function mostrar(seccion) {
    Object.values(secciones).forEach(s => s.classList.add("hidden"));

    if (seccion === "paquetes") {
        limpiarEstadoPago();
    }

    secciones[seccion].classList.remove("hidden");
    secciones[seccion].scrollIntoView({ behavior: "smooth" });
}


    // Botón descubre más
    document.getElementById("btnPaquetes")?.addEventListener("click", () => {
        mostrar("paquetes");
    });

    // Elegir paquete
    document.querySelectorAll(".btn-paquete").forEach(btn => {
        btn.addEventListener("click", () => {
            paqueteElegido = btn.dataset.paquete;

            if (paqueteElegido === "basico") {
                mostrar("descarga");
                simularDescarga();
            } else {
                mostrar("instalacion");
            }
        });
    });

    // Continuar a pago
    document.getElementById("btnPago")?.addEventListener("click", () => {
        mostrar("pago");
    });

    // Confirmar pago
    document.getElementById("btnPagar")?.addEventListener("click", () => {
        mostrar("descarga");
        simularDescarga();
    });

    // Botones atrás
    document.querySelectorAll(".btn-atras").forEach(btn => {
        btn.addEventListener("click", () => {
            mostrar(btn.dataset.volver);
        });
    });

    // Simulación descarga
    function simularDescarga() {
        let progreso = 0;
        const barra = document.getElementById("progreso");
        const porcentaje = document.getElementById("porcentaje");
        const estado = document.getElementById("estadoDescarga");

        const intervalo = setInterval(() => {
            progreso += 10;
            barra.style.width = progreso + "%";
            porcentaje.textContent = progreso + "%";

            if (progreso >= 100) {
                clearInterval(intervalo);
                estado.innerHTML = "✅ Descarga completada (demo)";
            }
        }, 500);
    }

});
