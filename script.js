function convertirMetros() {
    const metros = parseFloat(document.getElementById("metros").value);
    const resultado = document.getElementById("resultado");
    if (isNaN(metros) || metros < 0) {
        resultado.className = "alert alert-danger";
        resultado.textContent = "Ingrese una cantidad válida de metros.";
        resultado.classList.remove("d-none");
        return;
    }
    const km = metros / 1000;
    resultado.className = "alert alert-success";
    resultado.textContent = `${metros} metros = ${km} kilómetros`;
    resultado.classList.remove("d-none");
}
