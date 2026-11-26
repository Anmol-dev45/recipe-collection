export interface UserRecord {
  id: number;
  name: string;
  email: string;
  password: string; 
}

export type AuthUser = Omit<UserRecord, "password">;