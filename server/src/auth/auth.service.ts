import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { hash, compare } from 'bcrypt';
import { User } from '../entities/user.entity';
import { JwtService } from '@nestjs/jwt/dist/jwt.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private usersRepo: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async register(email: string, password: string) {
    const passwordHash = await hash(password, 10);
    const user = this.usersRepo.create({ email, passwordHash });
    await this.usersRepo.save(user);
    return { message: 'User registered successfully' };
  }

  async login(email: string, password: string) {
    const user = await this.usersRepo.findOne({ where: { email } });
    if (!user) throw new UnauthorizedException();

    const match = await compare(password, user.passwordHash);
    if (!match) throw new UnauthorizedException();

    const payload = { sub: user.id, email: user.email };
    const token = this.jwtService.sign(payload);

    return { access_token: token };
  }
  async login(email: string, password: string) {
  const user = await this.usersRepo.findOne({ where: { email } });
  if (!user) throw new UnauthorizedException();

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) throw new UnauthorizedException();

  const payload = { sub: user.id, email: user.email, role: user.role };

  const accessToken = this.jwtService.sign(payload, { expiresIn: '15m' });
  const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });

  // зберігаємо refresh токен у базі
  user.refreshToken = refreshToken;
  await this.usersRepo.save(user);

  return { access_token: accessToken, refresh_token: refreshToken };
}
}


