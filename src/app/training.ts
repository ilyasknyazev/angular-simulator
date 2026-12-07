export function sum(a: number, b: number): number {
  return a + b;
}

export type UploadStatus = 'loading' | 'success' | 'error';
export const uploadStatus: UploadStatus = 'loading';

export type TextFormat = 'uppercase' | 'lowercase' | 'capitalize';
export const textFormat: TextFormat = 'uppercase';

export interface IUser {
  id: number;
  name: string;
  email: string;
  age: number;
  isActive: boolean;
  phone?: string;
}

export interface IAdminUser extends IUser {
  role: 'admin' | 'superadmin';
  permission: string[];
  department: string;
}

export function formatText(text: string, format: TextFormat): string {
  switch (format) {
    case 'uppercase':
      return text.toUpperCase();
    case 'lowercase':
      return text.toLowerCase();
    case 'capitalize':
      return text
        .split(' ')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
    default:
      return text;
  }
}

export function removeChar(text: string, char: string): string {
  return text.split(char).join('');
}

export const users: IUser[] = [
  { id: 1, name: 'Jhon', email: 'jhon@mail.com', age: 25, isActive: true, phone: '+98881112222' },
  { id: 2, name: 'Bob', email: 'bob@mail.com', age: 31, isActive: false },
  { id: 3, name: 'Robert', email: 'robert@mail.com', age: 27, isActive: true },
  {
    id: 4,
    name: 'Jason',
    email: 'jason@mail.com',
    age: 19,
    isActive: false,
    phone: '+97771114444',
  },
];

export function filterUsers(list: IUser[], isActive: boolean): IUser[] {
  return list.filter((u) => u.isActive === isActive);
}

console.log(sum(5, 4));
console.log(formatText('hello world', 'capitalize'));
console.log(removeChar('hello world', 'l'));
console.log(filterUsers(users, true));
