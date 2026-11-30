export type UserRole = "user" | "host";

export interface SessionUser {
  name: string;
  role: UserRole;
}
