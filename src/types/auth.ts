export interface LoginCredentials {
  fullName: string;
  password: string;
  rememberMe: boolean;
}

export type LoginErrors = Partial<
  Record<"fullName" | "password", string>
>;