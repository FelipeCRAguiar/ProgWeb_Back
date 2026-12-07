import { PrismaService } from '../prisma/prisma.service.js';
import type { Prisma } from '../generated/prisma/client.js';

const prisma = new PrismaService();

export async function seedVisits() {
  await prisma.$connect();

  try {
    const visitanteIds = Array.from({ length: 25 }, (_, i) => i + 8); // IDs 8 a 32

    const adotantes = await prisma.user.findMany({
      where: {
        id: { in: visitanteIds },
        profile: 'ADOTANTE',
      },
      orderBy: { id: 'asc' },
    });

    const shelter = await prisma.shelter.findFirst({ orderBy: { id: 'asc' } });

    if (adotantes.length < 25 || !shelter) {
      console.log(
        `Verifique se os 25 visitantes (IDs 8 a 32) e o Shelter existem no banco. Encontrados: ${adotantes.length}.`,
      );
      return;
    }

    await prisma.visit.deleteMany();

    const visits: Prisma.VisitUncheckedCreateInput[] = [
      { userId: 8, shelterId: shelter.id, visitDate: new Date('2026-06-10'), status: 'CONFIRMADA' }, // camila
      { userId: 9, shelterId: shelter.id, visitDate: new Date('2026-06-11'), status: 'AGENDADA' },   // bruno
      { userId: 10, shelterId: shelter.id, visitDate: new Date('2026-06-12'), status: 'CONFIRMADA' }, // juliana
      { userId: 11, shelterId: shelter.id, visitDate: new Date('2026-06-13'), status: 'CANCELADA' },  // thiago
      { userId: 12, shelterId: shelter.id, visitDate: new Date('2026-06-14'), status: 'AGENDADA' },   // amanda
      { userId: 13, shelterId: shelter.id, visitDate: new Date('2026-06-15'), status: 'CONFIRMADA' }, // beatriz
      { userId: 14, shelterId: shelter.id, visitDate: new Date('2026-06-16'), status: 'CONFIRMADA' }, // gabriel
      { userId: 15, shelterId: shelter.id, visitDate: new Date('2026-06-17'), status: 'AGENDADA' },   // larissa
      { userId: 16, shelterId: shelter.id, visitDate: new Date('2026-06-18'), status: 'CONFIRMADA' }, // matheus
      { userId: 17, shelterId: shelter.id, visitDate: new Date('2026-06-19'), status: 'AGENDADA' },   // patricia
      { userId: 18, shelterId: shelter.id, visitDate: new Date('2026-06-20'), status: 'CONFIRMADA' }, // rodrigo
      { userId: 19, shelterId: shelter.id, visitDate: new Date('2026-06-21'), status: 'CANCELADA' },  // vanessa
      { userId: 20, shelterId: shelter.id, visitDate: new Date('2026-06-22'), status: 'CONFIRMADA' }, // diego
      { userId: 21, shelterId: shelter.id, visitDate: new Date('2026-06-23'), status: 'AGENDADA' },   // natalia
      { userId: 22, shelterId: shelter.id, visitDate: new Date('2026-06-24'), status: 'CONFIRMADA' }, // felipe
      { userId: 23, shelterId: shelter.id, visitDate: new Date('2026-06-25'), status: 'CONFIRMADA' }, // carolina
      { userId: 24, shelterId: shelter.id, visitDate: new Date('2026-06-26'), status: 'AGENDADA' },   // gustavo
      { userId: 25, shelterId: shelter.id, visitDate: new Date('2026-06-27'), status: 'CONFIRMADA' }, // isabela
      { userId: 26, shelterId: shelter.id, visitDate: new Date('2026-06-28'), status: 'AGENDADA' },   // henrique
      { userId: 27, shelterId: shelter.id, visitDate: new Date('2026-06-29'), status: 'CONFIRMADA' }, // leticia
      { userId: 28, shelterId: shelter.id, visitDate: new Date('2026-06-30'), status: 'CANCELADA' },  // leonardo
      { userId: 29, shelterId: shelter.id, visitDate: new Date('2026-07-01'), status: 'CONFIRMADA' }, // renata
      { userId: 30, shelterId: shelter.id, visitDate: new Date('2026-07-02'), status: 'AGENDADA' },   // vinicius
      { userId: 31, shelterId: shelter.id, visitDate: new Date('2026-07-03'), status: 'CONFIRMADA' }, // aline
      { userId: 32, shelterId: shelter.id, visitDate: new Date('2026-07-04'), status: 'AGENDADA' },   // pedro
    ];

    await prisma.visit.createMany({ data: visits });
    console.log(`${visits.length} visitas inseridas com sucesso para os visitantes 8 a 32!`);
  } finally {
    await prisma.$disconnect();
  }
}

seedVisits().catch((e) => {
  console.error(e);
  process.exit(1);
});