/** Character limits shared by the form inputs (maxLength) and the server-side checks in schemas.ts. */
export const limits = {
  name: 80,
  email: 120,
  // "+44 7462 262341" is 15 characters; one spare for an extra space.
  phone: 16,
  postcode: 8,
  otherService: 200,
  notes: 1000,
  contactMessage: 1000,
  quickMessage: 500,
} as const;

/** Characters a phone field accepts while typing: digits, spaces and a leading "+". */
export const cleanPhone = (value: string) =>
  value.replace(/[^\d+ ]/g, "").replace(/(?!^)\+/g, "");

/** Characters a name field accepts while typing: letters (any language), spaces, ' ’ . and -. */
export const cleanName = (value: string) => value.replace(/[^\p{L}\p{M} '’.-]/gu, "");

/** Email addresses never contain spaces. */
export const cleanEmail = (value: string) => value.replace(/\s/g, "");

/** Postcodes are letters, digits and a space, shown in capitals. */
export const cleanPostcode = (value: string) => value.replace(/[^A-Za-z0-9 ]/g, "").toUpperCase();
