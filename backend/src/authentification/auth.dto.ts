export class CreateUserDto {
  email: string;
  username: string;
  firstname: string;
  lastname: string;
  mdp: string; // mot de passe en clair reçu, à hasher ensuite
}

export class LoginDto {
  email: string;
  password: string;
}
