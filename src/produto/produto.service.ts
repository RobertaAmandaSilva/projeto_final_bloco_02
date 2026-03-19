import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Produto } from './produto.entity';
import { Categoria } from '../categoria/entities/categoria.entity';

@Injectable()
export class ProdutoService {
  constructor(
    @InjectRepository(Produto)
    private produtoRepository: Repository<Produto>,

    @InjectRepository(Categoria)
    private categoriaRepository: Repository<Categoria>,
  ) {}

  
  async create(produto: Produto, categoriaId?: number): Promise<Produto> {
    if (categoriaId) {
      const categoria = await this.categoriaRepository.findOneBy({ id: categoriaId });
      if (!categoria) {
        throw new NotFoundException(`Categoria com ID ${categoriaId} não encontrada`);
      }
      produto.categoria = categoria;
    }
    return this.produtoRepository.save(produto);
  }

  findAll(): Promise<Produto[]> {
    return this.produtoRepository.find();
  }

  async findOne(id: number): Promise<Produto> {
    const produto = await this.produtoRepository.findOneBy({ id });
    if (!produto) {
      throw new NotFoundException(`Produto com ID ${id} não encontrado`);
    }
    return produto;
  }

  async update(id: number, produtoData: Produto, categoriaId?: number): Promise<Produto> {
    const produto = await this.produtoRepository.findOneBy({ id });
    if (!produto) {
      throw new NotFoundException(`Produto com ID ${id} não encontrado`);
    }

    if (categoriaId) {
      const categoria = await this.categoriaRepository.findOneBy({ id: categoriaId });
      if (!categoria) {
        throw new NotFoundException(`Categoria com ID ${categoriaId} não encontrada`);
      }
      produto.categoria = categoria;
    }

    Object.assign(produto, produtoData);
    return this.produtoRepository.save(produto);
  }

  async remove(id: number): Promise<void> {
    const result = await this.produtoRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Produto com ID ${id} não encontrado`);
    }
  }
}