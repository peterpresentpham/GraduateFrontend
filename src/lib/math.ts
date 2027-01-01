export const round = (value: number, digits = 2) => {
  const factor = 10 ** digits;
  return Math.round((value + Number.EPSILON) * factor) / factor;
};

export const sum = (values: readonly number[]) => values.reduce((total, value) => total + value, 0);

export const average = (values: readonly number[]) =>
  values.length ? sum(values) / values.length : 0;
