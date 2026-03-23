const { createDate, addDays } = require('../utils/dateValidator');

const calcularSemanaSanta = (year) => {
  const a = year % 19;
  const b = year % 4;
  const c = year % 7;
  const d = (19 * a + 24) % 30;
  const dias = d + ((2 * b + 4 * c + 6 * d + 5) % 7);

  const domingoRamos = createDate(year, 3, 15 + dias);
  const domingoPascua = addDays(domingoRamos, 7);

  return {
    juevesSanto: addDays(domingoPascua, -3),
    viernesSanto: addDays(domingoPascua, -2),
    domingoPascua,
  };
};

module.exports = {
  calcularSemanaSanta,
};
