import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../common/base-entity';

@Entity('books')
export class BookEntity extends BaseEntity {
  @Column()
  title: string;

  @Column()
  author: string;

  @Column()
  price: number;

  @Column()
  description: string;
}
