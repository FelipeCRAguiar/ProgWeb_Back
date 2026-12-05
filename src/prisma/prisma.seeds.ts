import { PrismaService } from './prisma.service.js';
import { seedShelter } from '../shelter/shelter.seeds.js';
import { seedSpecies } from '../species/species.seeds.js';
import { seedRaces } from '../race/race.seeds.js';
import { seedUsers } from '../users/users.seeds.js';
import { seedAuth } from '../modules/auth/seed.js';
import { seedAnimals } from '../animals/animal.seeds.js';
import { seedAdoptions } from '../adoption/adoption.seed.js';
import { seedMedicalRecords } from '../medical-records/medical-records.seeds.js';

const prisma = new PrismaService();

async function main() {
  console.log('Inserindo os seeds...');

  await seedShelter();
  await seedSpecies();
  await seedRaces();
  await seedUsers();
  await seedAuth(prisma);
  await seedAnimals();
  await seedAdoptions(prisma);
  await seedMedicalRecords();

  console.log('Seeds foram executados com sucesso!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });