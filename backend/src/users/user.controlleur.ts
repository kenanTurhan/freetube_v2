import {
  Controller,
  Patch,
  Body,
  UseGuards,
  Req,
  BadRequestException,
  UnauthorizedException,
  UseInterceptors, // ✅ <-- ICI
  UploadedFile,

} from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../authentification/jwt-auth.guard';
import * as bcrypt from 'bcrypt';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UsersService) {}

  @UseGuards(JwtAuthGuard)
  @Patch('email')
  async updateEmail(@Req() req: any, @Body('email') email: string) {
    const userId = (req as any).user.userId;
    const existing = await this.userService.findbyemail(email);
    if (existing && existing.uuid !== userId) {
      throw new BadRequestException('Email déjà utilisé.');
    }

    return this.userService.updateUser(userId, { email });
  }

  @UseGuards(JwtAuthGuard)
  @Patch('username')
  async updateUsername(@Req() req: any, @Body('username') username: string) {
    const userId = (req as any).user.userId;
    const existing = await this.userService.findByUsername(username);
    if (existing && existing.uuid !== userId) {
      throw new BadRequestException('Nom d’utilisateur déjà pris.');
    }

    return this.userService.updateUser(userId, { username });
  }

  @UseGuards(JwtAuthGuard)
  @Patch('password')
  async updatePassword(@Req() req: any, @Body('password') password: string) {
    const userId = (req as any).user.userId;

    if (password.length < 8) {
      throw new BadRequestException('Le mot de passe doit faire au moins 8 caractères.');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    return this.userService.updateUser(userId, { hash_password: hashedPassword });
  }

@UseGuards(JwtAuthGuard)
@Patch('pp') // 👈 AJOUTE CECI !
@UseInterceptors(
  FileInterceptor('file', {
    storage: diskStorage({
      destination: './uploads',
      filename: (req, file, callback) => {
        const userId = (req as any).user.userId;
        if (!userId) {
          return callback(new Error('Utilisateur non authentifié'), '');
        }
        const uniqueSuffix = Date.now();
        const ext = extname(file.originalname);
        const filename = `${userId}-${uniqueSuffix}${ext}`;
        callback(null, filename);
      },
    }),
    fileFilter: (req, file, callback) => {
      if (!file.mimetype.match(/\/(jpg|jpeg|png|gif)$/)) {
        return callback(new Error('Seules les images sont autorisées!'), false);
      }
      callback(null, true);
    },
    limits: { fileSize: 5 * 1024 * 1024 },
  }),
)
async updateProfilePicture(
  @UploadedFile() file: Express.Multer.File,
  @Req() req: Request & { user: any },
) {
  if (!file) {
    throw new UnauthorizedException('Fichier manquant ou invalide');
  }

  const userId = req.user?.userId || req.user?.sub;
  if (!userId) {
    throw new UnauthorizedException('Utilisateur non authentifié');
  }

  const profilePicturePath = `/uploads/${file.filename}`;

  const updatedUser = await this.userService.updateUser(userId, {
    profilePicture: profilePicturePath,
  });

  return {
    message: 'Photo de profil mise à jour ✔️',
    user: updatedUser,
    profilePicturePath,
  };

}
}
