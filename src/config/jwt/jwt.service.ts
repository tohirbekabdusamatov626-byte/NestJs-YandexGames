import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import { JwtPayload } from '../types/jwt.type.js';

@Injectable()
export class JwtService {
  constructor(private readonly jwt: NestJwtService) { }

  // Token yaratadi !
  generateToken(data: JwtPayload): string {
    return this.jwt.sign(data)
  }

  // Token tekshiradi va malumot qaytaradi !
  verifyToken(token: string): JwtPayload {
    try {
      return this.jwt.verify(token)
    } catch (err) {
      throw new UnauthorizedException("Token notog'ri yoki vahti tugagan")
    }
  }
}
