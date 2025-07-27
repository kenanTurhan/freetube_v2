import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsersService } from "./users.service";
import { User } from "./user.entity";
import { UserController } from "./user.controlleur";

@Module({
    imports: [TypeOrmModule.forFeature([User])],
    providers: [UsersService],
    exports: [UsersService], // Pour que AuthModule puisse l'utiliser
    controllers: [UserController], // Ajout du contrôleur
})
export class UsersModule {}
