import { PrismaService } from '../prisma/prisma.service.js';

const prisma = new PrismaService();

export async function seedShelter() {
  await prisma.$connect();

  try {
    await prisma.shelter.deleteMany({});

    const shelter = await prisma.shelter.create({
      data: {
        name: 'Amigos do Bem',
        cnpj: '12345678000190',
        address: 'Rua Maria da Graça, 120 - Maria da Graça, Rio de Janeiro - RJ',
        phone: '(21) 98888-0000',
        email: 'contato@amigosdobem.com',
        maxCapacity: 200,
        workingHours: 'Todos os dias, 08h às 18h',
        atendeeLimit: 50,
        visitingHours: 'Ter, Qui e Sáb, 09h às 16h',
      },
    });

    console.log(`Abrigo "Amigos do Bem" criado com sucesso (id: ${shelter.id})!`);
    return shelter;
  } finally {
    await prisma.$disconnect();
  }
}

seedShelter().catch((e) => {
  console.error(e);
  process.exit(1);
});