// These are public demo credentials and fictional checkout details.
export const user = { username: 'standard_user', password: 'secret_sauce' };
export const customer = { firstName: 'Alex', lastName: 'Tester', postalCode: '12345' };
export const products = [
  { name: 'Sauce Labs Backpack', slug: 'sauce-labs-backpack' },
  { name: 'Sauce Labs Bike Light', slug: 'sauce-labs-bike-light' },
] as const;
