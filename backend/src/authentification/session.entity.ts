import { IsEmail, IsNotEmpty, IsString } from "class-validator";
import { Expose } from "class-transformer";

/**
 * DTO pour la connexion (login)
 */
export class LoginDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @IsString()
  password: string;
}

/**
 * Interface de session retournée après connexion
 */
export class Session {
  userId: number;
  username: string;
  email: string;
  createdAt: Date;
}

/**
 * Classe exposée (pour filtrer les champs sensibles, si besoin)
 */
export class ExposedSession {
  @Expose()
  userId: number;

  @Expose()
  username: string;

  @Expose()
  email: string;

  @Expose()
  createdAt: Date;
}
