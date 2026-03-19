import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Categoria } from '../categoria/entities/categoria.entity';

@Entity()
export class Produto {
  @PrimaryGeneratedColumn()
  id: number | undefined;

  @Column({ type: 'varchar', length: 100 })
  nome: string | undefined;

  @Column({ type: 'text' })
  descricao: string | undefined;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  preco: number | undefined;

  @ManyToOne(() => Categoria, categoria => categoria.produtos, { eager: true })
  categoria: Categoria | undefined;
}
