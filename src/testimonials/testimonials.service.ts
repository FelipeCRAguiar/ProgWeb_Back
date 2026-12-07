import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTestimonialDto } from './dto/create-testimonial.dto.js';
import { UpdateTestimonialDto } from './dto/update-testimonial.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class TestimonialsService {

  constructor(private readonly prisma: PrismaService) {}

  async create(createTestimonialDto: CreateTestimonialDto) {
    return this.prisma.testimonial.create({
      data: {
        ...createTestimonialDto,
        date: new Date(createTestimonialDto.date),
      },
    });
  }

  async findAll(params: { page?: number; limit?: number }) {
    const page = params.page && params.page > 0 ? Number(params.page) : 1;
    const limit = params.limit && params.limit > 0 ? Number(params.limit) : 10;
    const skip = (page - 1) * limit;
    return await this.prisma.testimonial.findMany({
      skip,
      take: limit,
      orderBy: { date: 'desc' },
    });
  }

  async findOne(id: number) {
    const testimonial = await this.prisma.testimonial.findFirst({
      where: { id: id }
    });
    if (!testimonial) {
      throw new HttpException('O depoimento não está cadastrado', HttpStatus.NOT_FOUND);
    }
    return testimonial;
  }

  async update(id: number, updateTestimonialDto: UpdateTestimonialDto) {
    const testimonial = await this.prisma.testimonial.findFirst({
      where: { id }
    });
    if (!testimonial) {
      throw new HttpException('O depoimento não está cadastrado', HttpStatus.NOT_FOUND);
    }
    return await this.prisma.testimonial.update({
      where: { id: id },
      data: {
        ...updateTestimonialDto,
        date: updateTestimonialDto.date ? new Date(updateTestimonialDto.date) : undefined,
      },
    });
  }

  async remove(id: number) {
    try {
      const testimonial = await this.prisma.testimonial.delete({
        where: { id: id }
      });
      return { message: `O depoimento de ${testimonial.authorName} foi deletado com sucesso` };
    } catch (error: any) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Depoimento ${id} não encontrado`);
      }
      throw new HttpException('Erro ao deletar o depoimento', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}