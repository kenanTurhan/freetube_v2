import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config'; // 👈
import { User } from './users/user.entity';
import { UsersService } from './users/users.service';
import { AuthService } from './authentification/auth.service';
import { AuthController } from './authentification/auth.controlleur';
import { AuthModule } from './authentification/auth.module';
import { UsersModule } from './users/users.module';
import { PostsModule } from './pik/pik.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: parseInt(config.get<string>('DB_PORT') ?? '5432', 10),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_NAME'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: true,
      }),
    }),

    TypeOrmModule.forFeature([User]),
    AuthModule,
    UsersModule,
    PostsModule,
  ],
  controllers: [AuthController],
  providers: [UsersService, AuthService],
})
export class AppModule {}
