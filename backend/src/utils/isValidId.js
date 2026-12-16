// A valid database id is a positive whole number (1, 2, 3 ...)
export const isValidId = (id) => /^[1-9]\d*$/.test(id);
