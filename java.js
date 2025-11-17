// 1. IF – Clasificación de presión arterial
function clasificarPresion() {
    let sis = parseInt(document.getElementById("sis").value);
    let dia = parseInt(document.getElementById("dia").value);
    let res = "";

    if (sis < 120 && dia < 80) res = "Normal";
    else if (sis < 130 && dia < 80) res = "Elevada";
    else if (sis < 140 || dia < 90) res = "HTA Grado 1";
    else res = "HTA Grado 2";

    document.getElementById("res1").innerText = "Resultado: " + res;
}

// 2. FOR – Registrar temperaturas
function registrarTemperaturas() {
    let n = parseInt(prompt("¿Cuántos pacientes?"));
    let suma = 0;

    for (let i = 1; i <= n; i++) {
        let t = parseFloat(prompt("Temperatura del paciente " + i + ":"));
        suma += t;
    }

    let promedio = suma / n;

    document.getElementById("res2").innerText =
        "Promedio de temperatura: " + promedio.toFixed(2) + "°C";
}

// 3. WHILE – Contar fiebre
function contarFiebre() {
    let temp = parseFloat(prompt("Ingrese temperatura (0 para terminar):"));
    let cont = 0;

    while (temp !== 0) {
        if (temp >= 38) cont++;
        temp = parseFloat(prompt("Ingrese temperatura (0 para terminar):"));
    }

    document.getElementById("res3").innerText =
        "Pacientes con fiebre (≥ 38°C): " + cont;
}

// 4. SWITCH – TRIAGE
function clasificarTriage() {
    let cod = parseInt(document.getElementById("triage").value);
    let cat;

    switch (cod) {
        case 1: cat = "Rojo (Emergencia)"; break;
        case 2: cat = "Amarillo (Urgente)"; break;
        case 3: cat = "Verde (No urgente)"; break;
        case 4: cat = "Azul (Consulta general)"; break;
        default: cat = "Código inválido";
    }

    document.getElementById("res4").innerText = "Categoría: " + cat;
}

// 5. DO WHILE – Saturación SpO2
function monitorearSpO2() {
    let nivel;
    let texto = "";
    let seguir;

    do {
        nivel = parseInt(prompt("Ingrese saturación SpO₂:"));
        texto += "SpO₂ registrada: " + nivel + "%\n";

        seguir = prompt("¿Registrar otro valor? (sí/no)").toLowerCase();
    } while (seguir !== "no");

    document.getElementById("res5").innerText = texto;
}
