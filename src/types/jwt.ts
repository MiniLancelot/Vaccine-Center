export type JWTPayload = {
  user_id: string;
  email: string;
  role: string;
  iss: string;
  sub: string;
  exp: number;
  nbf: number;
  iat: number;
};