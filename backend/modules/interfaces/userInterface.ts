// interfaces/user.interface.ts
export interface IUser {
  _id?: string;
  name: string;
  email: string;
  password?: string;
  role: "user" | "admin";
  provider: "credentials" | "google";
}
