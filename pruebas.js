const servicio=require("./ServicioFechas.js")

const anio = 2026
const DomingoPascua = servicio.getDomingoPascua(anio);
console.log(DomingoPascua)