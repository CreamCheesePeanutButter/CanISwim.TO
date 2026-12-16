import { User } from "../models/userModel";
export interface UserDTO {
  user: User;
  token: string;
  expiresIn: number;
}
