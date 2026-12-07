import { Injectable, NotFoundException, Optional } from '@nestjs/common';
import { AnimalsRepository } from './animals.repository.js';
import { CreateAnimalDto } from './dto/create-animal.dto.js';
import { UpdateAnimalDto } from './dto/update-animal.dto.js';
import { CreateAnimalImageDto } from './dto/create-animal-image.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class AnimalsService {
  constructor(
    private animalsRepository: AnimalsRepository,
    @Optional() private prisma?: PrismaService,
  ) {}

  calculateAge(birthday?: Date | string | null): number | null {
    if (!birthday) {
      return null;
    }
    const birth = new Date(birthday);
    if (Number.isNaN(birth.getTime())) {
      return null;
    }
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return Math.max(0, age);
  }

  private async attachAge<T extends { birthday?: Date | string | null }>(animal: T) {
    return {
      ...animal,
      age: this.calculateAge(animal.birthday),
    };
  }

  async findAll(page: number, limit: number, especieId?: number, status?: string) {
    const filters: any = {};

    if (especieId) {
      filters.race = { speciesId: Number(especieId) };
    }
    if (status) {
      filters.status = status;
    }

    const result = await this.animalsRepository.findAll(page, limit, filters);
    const dataWithAge = await Promise.all(
      result.data.map((animal: any) => this.attachAge(animal)),
    );

    return {
      data: dataWithAge,
      meta: {
        total: result.total,
        page,
        limit,
        totalPages: Math.ceil(result.total / limit),
      },
    };
  }

  async findOne(id: number) {
    const animal = await this.animalsRepository.findById(id);
    if (!animal) {
      throw new NotFoundException(`Animal com ID ${id} não encontrado`);
    }
    return this.attachAge(animal);
  }

  async findByShelter(shelterId: number) {
    const animals = await this.animalsRepository.findByShelterId(shelterId);
    return Promise.all(animals.map((animal: any) => this.attachAge(animal)));
  }

  async create(data: CreateAnimalDto) {
    const created = await this.animalsRepository.create({
      name: data.nome,
      sex: data.sexo,
      birthday: new Date(data.dataNascimento),
      description: data.descricao,
      raceId: data.racaId,
      shelterId: data.shelterId || null,
      status: 'DISPONIVEL',
    });
    return this.attachAge(created);
  }

  async update(id: number, data: UpdateAnimalDto) {
    await this.findOne(id);

    const updateData: any = {};
    if (data.nome) updateData.name = data.nome;
    if (data.sexo) updateData.sex = data.sexo;
    if (data.dataNascimento) updateData.birthday = new Date(data.dataNascimento);
    if (data.descricao) updateData.description = data.descricao;
    if (data.racaId) updateData.raceId = data.racaId;

    const updated = await this.animalsRepository.update(id, updateData);
    return this.attachAge(updated);
  }

  async updateStatus(id: number, status: string) {
    await this.findOne(id);
    return this.animalsRepository.update(id, { status });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.animalsRepository.delete(id);
    return { message: 'Animal removido com sucesso' };
  }

  async addImage(animalId: number, dto: CreateAnimalImageDto) {
    await this.findOne(animalId);

    return this.animalsRepository.createImage({
      animalId,
      imageUrl: dto.imageUrl,
    });
  }

  async obterAnimaisAdotados() {
    const result = await this.animalsRepository.findAll(1, 1, {
      status: 'ADOTADO',
    });

    return {
      numero: `+${result.total}`,
      titulo: 'Animais adotados',
      descricao: 'Cães, gatos e pequenos domésticos em novos lares.',
    };
  }

  async obterResgatesECuidados() {
    const result = await this.animalsRepository.findAll(1, 1, {});

    return {
      numero: `+${result.total}`,
      titulo: 'Resgates e cuidados',
      descricao: 'Atendimento veterinário, alimentação e abrigo seguro.',
    };
  }

  async obterCastradosEVacinados() {
    const todos = await this.animalsRepository.findAll(1, 1, {});

    if (!this.prisma) {
      return {
        numero: '100%',
        titulo: 'Castrados e vacinados',
        descricao: 'Prontos e acompanhados para adoção responsável.',
      };
    }

    const [castrados, vacinados] = await Promise.all([
      this.prisma.medicalRecord.findMany({
        where: { type: 'CASTRACAO' },
        select: { animalId: true },
        distinct: ['animalId'],
      }),
      this.prisma.medicalRecord.findMany({
        where: { type: 'VACINA' },
        select: { animalId: true },
        distinct: ['animalId'],
      }),
    ]);

    const vacinadosSet = new Set(vacinados.map((item) => item.animalId));
    const totalAmbos = castrados.filter((item) =>
      vacinadosSet.has(item.animalId),
    ).length;

    const percentual =
      todos.total > 0 ? Math.round((totalAmbos / todos.total) * 100) : 100;

    return {
      numero: `${percentual}%`,
      titulo: 'Castrados e vacinados',
      descricao: 'Prontos e acompanhados para adoção responsável.',
    };
  }

  async obterVisitasAoAbrigo() {
    if (!this.prisma) {
      return {
        numero: '+0',
        titulo: 'Visitas ao abrigo',
        descricao: 'Encontros que aproximam famílias e animais.',
      };
    }

    const total = await this.prisma.visit.count({
      where: {
        status: { not: 'CANCELADA' },
      },
    });

    return {
      numero: `+${total}`,
      titulo: 'Visitas ao abrigo',
      descricao: 'Encontros que aproximam famílias e animais.',
    };
  }

  async obterMetricasImpacto() {
    return Promise.all([
      this.obterAnimaisAdotados(),
      this.obterResgatesECuidados(),
      this.obterCastradosEVacinados(),
      this.obterVisitasAoAbrigo(),
    ]);
  }
}