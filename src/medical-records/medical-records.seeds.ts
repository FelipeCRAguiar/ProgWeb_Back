import { PrismaService } from '../prisma/prisma.service.js';
import type { Prisma } from '../generated/prisma/client.js';

const prisma = new PrismaService();

export async function seedMedicalRecords() {
  await prisma.$connect();

  try {
    const animals = await prisma.animal.findMany({
      orderBy: { id: 'asc' },
    });

    if (animals.length === 0) {
      console.log('Nenhum animal encontrado. Rode o seed de animais antes.');
      return;
    }

    const records: Prisma.MedicalRecordUncheckedCreateInput[] = [];

    for (const animal of animals) {
      records.push(
        {
          animalId: animal.id,
          type: 'VACINA',
          description: `Vacina antirrábica - ${animal.name}`,
          date: new Date('2026-02-10'),
          vaterinaryName: 'Dra. Souza',
        },
        {
          animalId: animal.id,
          type: 'CONSULTA',
          description: `Check-up geral - ${animal.name}`,
          date: new Date('2026-03-18'),
          vaterinaryName: 'Dr. Almeida',
        },
        {
          animalId: animal.id,
          type: 'EXAME',
          description: `Exame de sangue - ${animal.name}`,
          date: new Date('2026-04-02'),
          vaterinaryName: 'Dra. Souza',
        },
        {
          animalId: animal.id,
          type: 'CASTRACAO',
          description: `Castração - ${animal.name}`,
          date: new Date('2026-05-12'),
          vaterinaryName: 'Dr. Almeida',
        },
      );
    }

    await prisma.medicalRecord.deleteMany({});
    await prisma.medicalRecord.createMany({ data: records });

    console.log(
      `${records.length} registros médicos inseridos com sucesso para ${animals.length} animais!`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

seedMedicalRecords().catch((e) => {
  console.error(e);
  process.exit(1);
});