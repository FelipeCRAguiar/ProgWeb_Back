import { PrismaService } from '../prisma/prisma.service.js';
import type { Prisma } from '../generated/prisma/client.js';

const prisma = new PrismaService();

export async function seedAnimals() {
  await prisma.$connect();

  try {
    const shelterId = 1;

    await prisma.adoption.deleteMany();
    await prisma.visit.deleteMany();
    await prisma.animal.deleteMany();

    const animals: Prisma.AnimalUncheckedCreateInput[] = [
      {
        name: 'Lagertha',
        sex: 'FEMEA',
        birthday: new Date('2023-03-10'),
        description: 'Cão dócil, ativo e companheiro, ótimo para convivência diária.',
        status: 'DISPONIVEL',
        raceId: 1,
        shelterId,
      },
      {
        name: 'Chanel',
        sex: 'FEMEA',
        birthday: new Date('2025-05-15'),
        description: 'Hamster curiosa, tranquila e fácil de cuidar.',
        status: 'DISPONIVEL',
        raceId: 5,
        shelterId,
      },
      {
        name: 'Stuart',
        sex: 'MACHO',
        birthday: new Date('2025-02-20'),
        description: 'Porquinho-da-índia sociável e cheio de energia.',
        status: 'DISPONIVEL',
        raceId: 4,
        shelterId,
      },
      {
        name: 'Pernalonga',
        sex: 'MACHO',
        birthday: new Date('2024-08-05'),
        description: 'Coelho brincalhão e dócil, ideal para ambientes calmos.',
        status: 'DISPONIVEL',
        raceId: 3,
        shelterId,
      },
      {
        name: 'Francisco',
        sex: 'MACHO',
        birthday: new Date('2024-01-12'),
        description: 'Gato carinhoso, observador e muito tranquilo.',
        status: 'DISPONIVEL',
        raceId: 2,
        shelterId,
      },
    ];

    for (const animal of animals) {
      await prisma.animal.create({
        data: animal,
      });
    }

    console.log(`Animais inseridos com sucesso (shelterId: ${shelterId})!`);
  } finally {
    await prisma.$disconnect();
  }
}

seedAnimals().catch((e) => {
  console.error(e);
  process.exit(1);
});