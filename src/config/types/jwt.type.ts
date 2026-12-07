import { UserRole } from "./userRole.types.js"

export interface JwtPayload {
  id: number
  name: string
  role: UserRole
}
