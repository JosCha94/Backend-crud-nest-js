import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
  } from '@nestjs/common';
  
  const EXPECTED = 'token_porcambiar';
  
  @Injectable()
  export class FixedTokenGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
      const req = context.switchToHttp().getRequest<Request & { headers: Record<string, string | undefined> }>();
      const auth = req.headers['authorization'];
      const token = auth?.startsWith('Bearer ') ? auth.slice(7) : undefined;
  
    if (token !== EXPECTED) {
        throw new UnauthorizedException('Token inválido o faltante');
      }
      return true;
    }
  }