// posts/post.entity.ts
import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../users/user.entity';

@Entity('pik')
export class Post {
  @PrimaryGeneratedColumn('uuid')
  pikid: string;

  @ManyToOne(() => User, user => user.pik_a_une, { eager: true })
  @JoinColumn({ name: 'iduser' }) // clé étrangère
  user: User;

  @Column()
  urlphoto: string;


  @Column({ default: 0 })
  upvote: number;

  @CreateDateColumn()
  date: Date;

  @Column()
  tile: string;

  @Column({ nullable: true, type: 'float' })
  lattitude: number;

  @Column({ nullable: true, type: 'float' })
  longitude: number;

  @Column({ nullable: true, type: 'text' })
  description: string;

  @Column({ nullable: true })
  ville: string;

  @Column({ nullable: true })
  pays: string;

  @Column({ default: false })
  prive: boolean;
}
