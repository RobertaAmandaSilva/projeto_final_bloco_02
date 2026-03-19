import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Produto } from '../../produto/produto.entity';

@Entity({ name: "tb_categorias" })
export class Categoria {

  @PrimaryGeneratedColumn()
  id: number | undefined;

  @Column({ type: 'varchar', length: 100 })
  nome: string | undefined;

  @Column({ type: 'varchar', length: 255 })
  descricao: string | undefined;

  @OneToMany(() => Produto, (produto) => produto.categoria)
  produtos: Produto[] | undefined;
}