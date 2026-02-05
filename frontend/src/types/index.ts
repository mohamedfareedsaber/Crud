export type Role = 'admin' | 'user';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface RouterItem {
  _id: string;
  name: string;
  host: string;
  username: string;
  status: 'online' | 'offline' | 'unknown';
}
