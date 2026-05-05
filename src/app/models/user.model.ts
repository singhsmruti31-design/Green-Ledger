export interface User {
  uid: string;
  email: string;
  displayName?: string;
  role: UserRole;
  createdAt: string;
}

export enum UserRole {
  ADMIN = 'admin',
  MEMBER = 'member',
}