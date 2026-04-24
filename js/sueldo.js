
$(document).ready(function () {

    function calcularTodo() {
        const sueldo = parseFloat($("#sueldo").val()) || 0;
        const beneficios = parseFloat($("#beneficios").val()) || 0;
        const comisiones = parseFloat($("#comisiones").val()) || 0;

        const ahorro = parseFloat($("#ahorro").val()) || 0;
        const descuentos = parseFloat($("#descuentos").val()) || 0;

        const totalGanado = sueldo + beneficios + comisiones;
        const cuotaIgss = sueldo * 0.0483;
        const totalDescuentos = cuotaIgss + ahorro + descuentos;
        const sueldoLiquido = totalGanado - totalDescuentos;

        $("#totalGanado").text("Q" + totalGanado.toFixed(2));

        $("#iggs").text(cuotaIgss.toFixed(2));

        $("#totalDescuentos").text("Q" + totalDescuentos.toFixed(2));

        $("#sueldoliquido").text("Q" + sueldoLiquido.toFixed(2));
    }


    $("#sueldo, #beneficios, #comisiones, #ahorro, #descuentos").on('input', function () {
        calcularTodo();
    });

});




