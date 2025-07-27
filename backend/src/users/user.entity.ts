import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users') // <== nom de la table
export class User {
  @PrimaryGeneratedColumn('uuid')
  uuid: string;

  @Column()
  nom: string;

  @Column()
  prenom: string;

  @Column()
  hash_password: string;

  @Column({ unique: true })
  username: string;

  @Column({ unique: true }) 
  email: string;

  @Column({ nullable: true })
  bio: string;

  @Column({ type: 'int', nullable: true })
  age: number;

  @Column({ nullable: true })
  pik_a_une: string;

  @Column({ default: 0 })
  rank: number;

  @Column({ default: false })
  isadmin: boolean;

  @Column({ nullable: true })
  profilePicture: string; 
}
