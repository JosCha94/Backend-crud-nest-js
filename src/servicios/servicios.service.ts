import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ServiciosService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.servicio.findMany({
      orderBy: { id: 'desc' },
    });
  }

  create(data: { nombre: string; descripcion: string }) {
    return this.prisma.servicio.create({ data });
  }

  update(id: number, data: { nombre?: string; descripcion?: string }) {
    return this.prisma.servicio.update({
      where: { id },
      data,
    });
  }

  remove(id: number) {
    return this.prisma.servicio.delete({
      where: { id },
    });
  }
}
