import { Entity, Column, DeleteDateColumn } from 'typeorm';
import { BaseEntity } from './common/base-entity';

@Entity('books')
export class BookEntity extends BaseEntity {
  @Column('varchar', { length: 255, unique: true, nullable: false })
  title: string;

  @Column('varchar', { length: 255, nullable: false })
  author: string;

  @Column('decimal', { precision: 10, scale: 2, nullable: false })
  price: number;

  @Column('text')
  description: string;

  @DeleteDateColumn({ nullable: true })
  deletedAt: Date;
}
