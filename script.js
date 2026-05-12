document.getElementById("btnCalcular").addEventListener("click", function() {
    const resArea = document.getElementById("resultadoArea");
    const nombre = document.getElementById("nombreCliente").value.trim();
    const sucursal = document.getElementById("sucursal").value.trim();
    
    let errores = [];
    let sumaP = 0;
    let totalPonderado = 0;

    if (nombre === "") errores.push("El nombre del cliente es obligatorio.");
    if (sucursal === "") errores.push("La sucursal visitada es obligatoria.");

    for (let i = 1; i <= 5; i++) {
        const cal = parseFloat(document.getElementById(`calif${i}`).value);
        const pes = parseFloat(document.getElementById(`peso${i}`).value);

        if (isNaN(cal) || cal < 1 || cal < 1 || cal > 5) {
            errores.push(`La calificación del aspecto ${i} debe estar entre 1 y 5.`);
        }
        if (isNaN(pes) || pes < 0 || pes > 100) {
            errores.push(`El peso del aspecto ${i} debe estar entre 0 y 100.`);
        }
        sumaP += (isNaN(pes) ? 0 : pes);
        totalPonderado += (cal * pes) / 100;
    }

    if (sumaP !== 100) {
        errores.push(`Los pesos deben sumar 100% (actual: ${sumaP}%).`);
    }


    document.getElementById("sumaActual").textContent = sumaP + "%";

    if (errores.length > 0) {

        resArea.innerHTML = `
            <div class="error-box">
                <h4>Corrige los siguientes errores:</h4>
                <ul><li>${errores.join("</li><li>")}</li></ul>
            </div>`;
    } else {
        const final = totalPonderado;
        let cat = ""; let color = "";
        if (final >= 4.5) { cat = "Cliente Promotor"; color = "verde"; }
        else if (final >= 3.5) { cat = "Cliente Satisfecho"; color = "azul"; }
        else if (final >= 2.5) { cat = "Cliente Neutral"; color = "naranjo"; }
        else { cat = "Cliente Detractor"; color = "rojo"; }

        resArea.innerHTML = `
            <div class="resultado-box ${color}">
                <h2>${final.toFixed(2)}</h2>
                <p><strong>${cat}</strong></p>
                <p>${nombre} - ${sucursal}</p>
            </div>`;
    }
});