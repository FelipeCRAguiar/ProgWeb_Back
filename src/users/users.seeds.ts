import { PrismaService } from '../prisma/prisma.service.js';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaService();

export async function seedUsers() {
  await prisma.$connect();

  try {
    const password = await bcrypt.hash('Senha@123', 10);

    const users = [
      {
        username: 'admin',
        email: 'admin@amigosdobem.com',
        cpf: '11111111111',
        phone: '(21) 98888-0001',
        birthday: new Date('1990-03-15'),
        profile: 'ADMIN' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'roberta',
        email: 'roberta@amigosdobem.com',
        cpf: '22222222222',
        phone: '(21) 98888-0002',
        birthday: new Date('1995-07-22'),
        profile: 'VOLUNTARIO' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'carlos',
        email: 'carlos@amigosdobem.com',
        cpf: '33333333333',
        phone: '(21) 98888-0003',
        birthday: new Date('1997-04-10'),
        profile: 'VOLUNTARIO' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'mariana',
        email: 'mariana@amigosdobem.com',
        cpf: '44444444444',
        phone: '(21) 98888-0004',
        birthday: new Date('1999-09-18'),
        profile: 'VOLUNTARIO' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'lucas',
        email: 'lucas@amigosdobem.com',
        cpf: '55555555555',
        phone: '(21) 98888-0005',
        birthday: new Date('1993-12-02'),
        profile: 'VOLUNTARIO' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'fernanda',
        email: 'fernanda@amigosdobem.com',
        cpf: '66666666666',
        phone: '(21) 98888-0006',
        birthday: new Date('2001-06-25'),
        profile: 'VOLUNTARIO' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'rafael',
        email: 'rafael@amigosdobem.com',
        cpf: '77777777777',
        phone: '(21) 98888-0007',
        birthday: new Date('1996-02-14'),
        profile: 'VOLUNTARIO' as const,
        status: 'ATIVO' as const,
      },
    ];

    await prisma.adoption.deleteMany();
    await prisma.visit.deleteMany();
await prisma.donation.deleteMany();
await prisma.user.deleteMany();

    for (const user of users) {
      await prisma.user.upsert({
        where: { email: user.email },
        update: {},
        create: {
          ...user,
          password,
        },
      });
    }

    console.log('Usuários de teste inseridos (senha: Senha@123)');
  } finally {
    await prisma.$disconnect();
  }
}

seedUsers().catch((e) => {
  console.error(e);
  process.exit(1);
});