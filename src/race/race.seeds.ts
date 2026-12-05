import { PrismaService } from '../prisma/prisma.service.js';

const prisma = new PrismaService();

export async function seedRaces() {
  await prisma.$connect();

  try {
    const races = [
      {
        name: 'SRD (Vira-lata)',
        size: 'MEDIO' as const,
        speciesId: 1,
      },
      {
        name: 'Tabby Cinza',
        size: 'PEQUENO' as const,
        speciesId: 2,
      },
      {
        name: 'Mini Lop',
        size: 'PEQUENO' as const,
        speciesId: 3, 
      },
      {
        name: 'Abissínio',
        size: 'PEQUENO' as const,
        speciesId: 4, 
      },
      {
        name: 'Sírio',
        size: 'PEQUENO' as const,
        speciesId: 5,
      },
    ];

    await prisma.race.deleteMany({});

    await prisma.race.createMany({
      data: races,
    });

    console.log('5 raças do front-end foram inseridas com sucesso!');
  } finally {
    await prisma.$disconnect();
  }
}

seedRaces().catch((e) => {
  console.error(e);
  process.exit(1);
});