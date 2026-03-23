class ServicioFechas{

    static getDomingoPascua(anio)
    {
        const a = anio % 19;
        const b = anio % 4;
        const c = anio % 7;
        const d = (19*a+24) % 30;

        const dias = d + (2*b+4*c+6*d+5) % 7;

        let dia = 22 + dias
        let mes = 3;

        if (dia > 31)
        {
            dias -=31
            mes = 4;
        }

        return new Date(anio, mes - 1, dia);

    }

}

Module.exports = ServicioFechas;