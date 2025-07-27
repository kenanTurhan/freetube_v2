import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from '../users/user.entity';
import { UsersService } from '../users/users.service'; // <-- IMPORT ICI
import { OAuth2Client } from 'google-auth-library';
import { UnauthorizedException } from '@nestjs/common';

@Injectable()

export class AuthService {
  private client: OAuth2Client;

  constructor(
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService, // <-- INJECTION ICI

  ) {
    this.client = new OAuth2Client(process.env['GOOGLE_CLIENT_ID']);
;
  }
  async loginWithGoogle(googleToken: string) {
    const ticket = await this.client.verifyIdToken({
      idToken: googleToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (!payload) {
      throw new UnauthorizedException('Invalid Google token');
    }

    const { email, given_name, family_name } = payload;

  if (!email) {
    throw new UnauthorizedException("Email non fourni par Google");
}

if (!email || !given_name || !family_name) {
  throw new Error('Informations manquantes pour la création du compte utilisateur Google.');
}

let user = await this.usersService.findbyemail(email);

if (!user) {
  let username = given_name;
  let suffix = 1;

  // Vérifie que le username n'existe pas déjà, sinon ajoute un suffixe
  while (await this.usersService.findByUsername(username)) {
    username = `${given_name}${suffix}`;
    suffix++;
  }

  user = await this.usersService.create({
    email,
    username,
    nom: family_name,
    prenom: given_name,
    hash_password: '',
  });
}


    const jwt = this.jwtService.sign({
      sub: user.uuid,
      username: user.username,
      isadmin: user.isadmin,
    });

    return {
      access_token: jwt,
      user: {
        uuid: user.uuid,
        username: user.username,
        email: user.email,
        nom: user.nom,
        prenom: user.prenom,
        rank: user.rank,
        isadmin: user.isadmin,
        connectedAt: new Date(),
      },
    };
  }


  async createSession(user: User) {
    const payload = {
      sub: user.uuid,
      username: user.username,
      isadmin: user.isadmin,
    };

    const token = await this.jwtService.signAsync(payload);

    return {
      uuid: user.uuid,
      username: user.username,
      email: user.email,
      nom: user.nom,
      prenom: user.prenom,
      rank: user.rank,
      isadmin: user.isadmin,
      connectedAt: new Date(),
      access_token: token,
      profilePicture: user.profilePicture, // Assurez-vous que le profil a une photo
    };
  }

  async generateJwtToken(user: User): Promise<string> {
    const payload = {
      sub: user.uuid,
      username: user.username,
      isadmin: user.isadmin,
    };
    return this.jwtService.signAsync(payload);
  }

  async validateOrCreateGoogleUser(data: { email: string; username: string }) {
    let user = await this.usersService.findbyemail(data.email);

    if (!user) {
      user = await this.usersService.create({
        email: data.email,
        username: data.username,
        nom: '',
        prenom: '',
        hash_password: '',
      });
    }

    return user;
  }
}
