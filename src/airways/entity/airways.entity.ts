import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

import { User } from '../../users/entity/users.entity';

@Entity('airways')
export class Airway {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 20 })
  flightNum: string;

  @Column({ type: 'varchar', length: 10 })
  departureTime: string;

  @Column({ type: 'varchar', length: 10 })
  arrivalTime: string;

  @Column({ type: 'varchar', length: 100 })
  flightCompany: string;

  @OneToMany(() => User, (user) => user.airway)
  users: User[];

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
