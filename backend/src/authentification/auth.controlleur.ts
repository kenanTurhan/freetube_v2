import {
  Controller,
  Post,
  Get,
  Body,
  HttpException,
  HttpStatus,
  UseGuards,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';  // <-- ici c'est important


import * as bcrypt from 'bcrypt';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly usersService: UsersService,
    private readonly authService: AuthService,
  ) {}

  @Get('google')
  @UseGuards(AuthGuard('google'))
  async googleAuth() {
    // Redirection automatique vers Google
  }

  @Get('google/redirect')
  @UseGuards(AuthGuard('google'))
  async googleAuthRedirect(@Req() req: Request & { user: any }) {
    const user = req.user;
    return this.authService.createSession(user);
  }


  // auth.controller.ts
@Post('google')
async loginWithGoogle(@Body('credential') googleToken: string) {
  return this.authService.loginWithGoogle(googleToken);
}

  @Post('register')
  async register(@Body() body: {
    username: string;
    email: string; // Utilisation de l'email pour l'inscription
    nom: string;
    prenom: string;
    password: string;
    age?: number;
    bio?: string;
    pik_a_une?: string;
    profilePicture?: string;
  }) {
    const existingUser = await this.usersService.findByUsername(body.username);
      console.log('Existing user:', existingUser); // <== log ici

    if (existingUser) {
      throw new HttpException('Username already in use', HttpStatus.BAD_REQUEST);
    }

    const hash = await bcrypt.hash(body.password, 10);

    const user = await this.usersService.create({
      username: body.username,
      nom: body.nom,
      email: body.email, // Utilisation du username comme email
      prenom: body.prenom,
      hash_password: hash,
      age: body.age,
      bio: body.bio,
      pik_a_une: body.pik_a_une,
      profilePicture: body.profilePicture,
    });
    console.log('User created:', user); // <== log ici

    return this.authService.createSession(user);
  }

  @Post('login')

@Post('login')
async login(@Body() body: { usernameOrEmail: string; password: string }) {
  const { usernameOrEmail, password } = body;

  // Recherche l'utilisateur soit par username soit par email
  let user = await this.usersService.findByUsername(usernameOrEmail);

  if (!user) {
    user = await this.usersService.findbyemail(usernameOrEmail);
  }

  if (!user) {
    throw new UnauthorizedException('Utilisateur non trouvé');
  }

  const isPasswordCorrect = await bcrypt.compare(password, user.hash_password);
  if (!isPasswordCorrect) {
    throw new UnauthorizedException('Mot de passe incorrect');
  }

  // Création de la session / token JWT
  return this.authService.createSession(user);
}

  
}
