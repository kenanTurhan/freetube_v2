import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async findByUsername(username: string): Promise<User | null> {
    return this.userRepository.findOne({ where: { username } });
  }

  async findbyemail(email: string) : Promise<User | null> {
  return this.userRepository.findOne({ where: { email } });

}

 async create(userData: Partial<User>): Promise<User> {
  const user = this.userRepository.create(userData);
  const savedUser = await this.userRepository.save(user); // <- bien déclarer const et await
  console.log('Utilisateur créé en DB:', savedUser);
  return savedUser;
}

async updateUser(userId: number, updateData: Partial<User>): Promise<User> {
    const user = await this.userRepository.findOne({ where: { uuid: String(userId) } });
    if (!user) {
      throw new NotFoundException('Utilisateur non trouvé');
    }

    Object.assign(user, updateData);
    return this.userRepository.save(user);
  }
}

