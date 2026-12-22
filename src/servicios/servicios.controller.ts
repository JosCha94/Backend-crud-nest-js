import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ServiciosService } from './servicios.service';
import { UseGuards } from '@nestjs/common';
import { FixedTokenGuard } from '../common/guards/fixed-token.guard';

@Controller('servicios')
export class ServiciosController {
  constructor(private readonly serviciosService: ServiciosService) {}

  @Get()
  findAll() {
    return this.serviciosService.findAll();
  }

  @Post()
  @UseGuards(FixedTokenGuard)
  create(@Body() body: { nombre: string; descripcion: string }) {
    return this.serviciosService.create(body);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: { nombre?: string; descripcion?: string }) {
    return this.serviciosService.update(+id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.serviciosService.remove(+id);
  }
}
