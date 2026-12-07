import { SetMetadata } from "@nestjs/common"
import { UserRole } from "../../config/types/userRole.types.js"

export const UserRoles = (...roles: UserRole[]) => SetMetadata('roles', roles)
