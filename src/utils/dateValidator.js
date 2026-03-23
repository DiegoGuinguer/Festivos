const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const isValidDateString = (value) => {
  if (!value || !ISO_DATE.test(value)) {
    return false;
  }

  const [year, month, day] = value.split('-').map(Number);
  const candidate = new Date(year, month - 1, day);

  return (
    candidate.getFullYear() === year &&
    candidate.getMonth() === month - 1 &&
    candidate.getDate() === day
  );
};

const createDate = (year, month, day) => new Date(year, month - 1, day);

const toIsoDate = (date) => date.toISOString().split('T')[0];

const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

const moveToNextMonday = (date) => {
  const day = date.getDay();
  const offset = (8 - day) % 7;
  return addDays(date, offset);
};

const isSameDay = (left, right) =>
  left.getFullYear() === right.getFullYear() &&
  left.getMonth() === right.getMonth() &&
  left.getDate() === right.getDate();

module.exports = {
  isValidDateString,
  createDate,
  toIsoDate,
  addDays,
  moveToNextMonday,
  isSameDay,
};
