// posts/posts.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from './pik.entity';
import { Repository } from 'typeorm';
import { CreatePostDto } from './pik.dto';
import { User } from '../users/user.entity';
//import { JwtAuthGuard } from '../auth/jwt-auth.guard';


@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,

    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

async create(createPostDto: CreatePostDto, userPayload: any): Promise<Post> {
  const user = await this.usersRepository.findOneBy({ uuid: userPayload.sub }); // ou userPayload.id
  if (!user) throw new Error('User not found');

  const { tile, description, ville, pays, lattitude, longitude, prive } = createPostDto;

  const post = this.postsRepository.create({
    user,
    tile,
    description,
    ville,
    pays,
    lattitude,
    longitude,
    prive,
    urlphoto: '', // à gérer si tu fais upload plus tard
  });

  return this.postsRepository.save(post);
}


  findAll(): Promise<Post[]> {
    return this.postsRepository.find();
  }

  // autres méthodes : findOne, update, delete...
}
