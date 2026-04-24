$(document).ready(function () {


    function calculo() {
        const sueldo = parseFloat($("#sueldo").val()) || 0;
        const anos = parseFloat($("#anos").val()) || 0;
        const meses = parseFloat($("#meses").val()) || 0;
        const pendiente = parseFloat($("#salarioPendiente").val()) || 0;
        const deuda = parseFloat($("#deudas").val()) || 0;

        const totalMeses = anos * 12 + meses;

        const indep = totalMeses / 12 * sueldo;

        const bono = sueldo / 12 * meses;
        const aguinaldo = sueldo / 12 * meses;

        const dia = sueldo / 30 * pendiente
        const indemnizacion = indep + bono + aguinaldo + dia - deuda

        $("#bono14").text(bono.toFixed(2));
        $("#aguinaldo").text(aguinaldo.toFixed(2));

        $("#totalIndemnizacion").text(indemnizacion.toFixed(2));

    }

    $("#sueldo, #anos, #meses, #salarioPendiente, #deudas").on("input", function () {
        calculo();
    })


})