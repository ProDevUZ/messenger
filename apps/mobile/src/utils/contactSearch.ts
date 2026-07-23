import { Contact } from '../types';

export function contactFullName(contact: Contact): string {
  return [contact.firstName, contact.lastName].filter(Boolean).join(' ');
}

export function matchesContact(contact: Contact, rawQuery: string): boolean {
  const query = rawQuery.trim().toLocaleLowerCase();
  if (!query) return true;
  const username = contact.username ?? '';
  const values = [contact.firstName, contact.lastName ?? '', contact.phoneNumber];
  if (username) values.push(username, `@${username}`);
  if (values.some((value) => value.toLocaleLowerCase().includes(query))) return true;

  const phoneQuery = query.replace(/[^\d+]/g, '');
  return phoneQuery.length > 0 && contact.phoneNumber.replace(/[^\d+]/g, '').includes(phoneQuery);
}
