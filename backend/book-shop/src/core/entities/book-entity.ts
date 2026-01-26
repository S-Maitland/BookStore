import { Entity, Column } from 'typeorm';
import { BaseEntity } from './common/base-entity';

@Entity('books')
export class BookEntity extends BaseEntity {
  @Column('varchar', { length: 255, unique: true })
  title: string;

  @Column('varchar', { length: 255 })
  author: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column('text')
  description: string;

  @Column('boolean', { default: false })
  isSoftDeleted: boolean;
}
