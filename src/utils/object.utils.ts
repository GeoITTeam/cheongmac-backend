export const getKeyByValue = (object: any, value: any): any | undefined =>
  Object.keys(object).find((key) => object[key] === value);
