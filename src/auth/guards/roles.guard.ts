import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { Role } from '../enums/role.enum';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();

    // ชั่วคราว: debug ดูค่าจริง
    console.log('requiredRoles:', JSON.stringify(requiredRoles));
    console.log('user.role:', JSON.stringify(user.role));
    console.log('match:', requiredRoles.some((role) => user.role === role));

    return requiredRoles.some((role) => user.role === role);
  }
}