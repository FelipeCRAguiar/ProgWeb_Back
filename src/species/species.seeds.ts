import { PrismaService } from '../prisma/prisma.service.js';

const prisma = new PrismaService();

export async function seedSpecies() {
  await prisma.$connect();

  try {
    const species = [
      {
        name: 'Cachorro',
        description: 'Cães de diversos portes, idades e temperamentos prontos para adoção.',
        active: true,
      },
      {
        name: 'Gato',
        description: 'Felinos carinhosos e adaptáveis a apartamentos ou casas.',
        active: true,
      },
      {
        name: 'Coelho',
        description: 'Coelhos dóceis e de pequeno porte cuidados pelo abrigo.',
        active: true,
      },
      {
        name: 'Porquinho-da-índia',
        description: 'Pequenos roedores sociáveis e afetuosos que adoram companhia.',
        active: true,
      },
      {
        name: 'Hamster',
        description: 'Pequenos roedores curiosos e de fácil manejo em ambientes compactos.',
        active: true,
      },
    ];

    await prisma.race.deleteMany();
    await prisma.species.deleteMany({});

    await prisma.species.createMany({
      data: species,
    });

    console.log('5 espécies do Amigos do Bem inseridas com sucesso!');
  } finally {
    await prisma.$disconnect();
  }
}

seedSpecies().catch((e) => {
  console.error(e);
  process.exit(1);
});