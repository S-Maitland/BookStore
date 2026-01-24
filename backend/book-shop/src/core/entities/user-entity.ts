import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../common/base-entity';

@Entity('user')
export class UserEntity extends BaseEntity {
  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  email: string;

  @Column()
  phoneNumber: string;
}
