import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostsService } from './pik.service';
import { PostsController } from './pik.controlleur';
import { Post } from './pik.entity';
import { User } from '../users/user.entity';  // chemin selon ton projet

@Module({
  imports: [
    TypeOrmModule.forFeature([Post, User]),  // <- ajoute User ici
  ],
  providers: [PostsService],
  controllers: [PostsController],
  exports: [PostsService],
})
export class PostsModule {}
