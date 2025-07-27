// posts/posts.controller.ts
import { Controller, Get, Post, Body, UseGuards, Req } from '@nestjs/common';
import { PostsService } from './pik.service';
import { CreatePostDto } from './pik.dto';
import { JwtAuthGuard } from '../authentification/jwt-auth.guard';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Body() createPostDto: CreatePostDto, @Req() req) {
    // req.user est injecté par JwtAuthGuard après validation du token
    return this.postsService.create(createPostDto, req.user);
  }

  @Get()
  findAll() {
    return this.postsService.findAll();
  }
}
