import { Controller, Post, Body, Get } from '@nestjs/common';
import { CategoriaService } from './categoria.service';
import { Categoria } from './entities/categoria.entity';
@Controller('categoria')
export class CategoriaController {
  constructor(private readonly categoriaService: CategoriaService) {}

  @Post()
  create(@Body() categoriaData: Categoria) {
    return this.categoriaService.create(categoriaData);
  }

  @Get()
  findAll() {
    return this.categoriaService.findAll();
  }
}