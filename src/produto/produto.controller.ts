import { Controller, Get, Post, Body, Param, Query, NotFoundException } from '@nestjs/common';
import { ProdutoService } from './produto.service';
import { Produto } from './produto.entity';

@Controller('produto')
export class ProdutoController {
  produtoRepository: any;
    categoriaRepository: any;
  constructor(private readonly produtoService: ProdutoService) {}

  
  @Post()
  async create(produto: Produto): Promise<Produto> {
  if (produto.categoria?.id) {
    const categoria = await this.categoriaRepository.findOneBy({
      id: produto.categoria.id,
    });

    if (!categoria) {
      throw new NotFoundException('Categoria não encontrada');
    }

    produto.categoria = categoria;
  }

  return this.produtoRepository.save(produto);
}

  
  @Get()
  async findAll(): Promise<Produto[]> {
    return this.produtoService.findAll();
  }

  
  @Get(':id')
  async findOne(@Param('id') id: number): Promise<Produto> {
    return this.produtoService.findOne(id);
  }
}