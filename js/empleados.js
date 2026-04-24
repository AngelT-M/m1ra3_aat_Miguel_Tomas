$(document).ready(function () {

    const tabla = $("#tabla")


    $("#eliminarPrimero").click(function () {
        tabla.find("tbody tr:first").remove()
    })

    $("#eliminarUltimo").click(function () {
        tabla.find("tbody tr:last").remove()
    })

    $("#guardar").click(function () {
        const nombre = $("#nombre").val()
        const fecha = $("#fecha").val()
        const puesto = $("#puesto").val()
        const salario = $("#salario").val()
        tabla.find("tbody:last").append(`<tr><td>${nombre}</td><td>${fecha}</td><td>${puesto}</td><td>Q${salario}</td></tr>`)
    })
})

