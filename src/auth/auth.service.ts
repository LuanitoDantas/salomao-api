import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async login(username: string, password: string) {
    const user = await this.usersService.findByUsername(username);
    if (!user) throw new UnauthorizedException('Usuário ou senha inválidos');
    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new UnauthorizedException('Usuário ou senha inválidos');
    const payload = { sub: user.id, email: user.email, username: user.username };
    return { access_token: this.jwtService.sign(payload) };
  }
}
