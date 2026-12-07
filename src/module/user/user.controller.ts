import { Controller, Get, UseGuards } from '@nestjs/common';
import { UserRoles } from '../../common/decorators/role.decorator.js';
import { AuthGuard } from '../../common/guard/auth.guard.js';
import { RolesGuard } from '../../common/guard/role.guard.js';
import { UserRole } from '../../config/types/userRole.types.js';
import { UserService } from './user.service.js';

@Controller('user')
export class UserController {
  constructor(private readonly service: UserService) { }

  // ADMIN
  @UserRoles(UserRole.ADMIN)
  @UseGuards(AuthGuard, RolesGuard)
  @Get()
  getAll() {
    return this.service.getAllUsers()
  }

  // USER | ADMIN
  @UseGuards(AuthGuard, RolesGuard)
  @UserRoles(UserRole.ADMIN, UserRole.USER)
  @Get('me')
  getMe() {
    return this.service.getMe()
  }
}
