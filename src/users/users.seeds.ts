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
      {
        username: 'camila',
        email: 'camila@amigosdobem.com',
        cpf: '88888888888',
        phone: '(21) 98888-0008',
        birthday: new Date('1998-05-11'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'bruno',
        email: 'bruno@amigosdobem.com',
        cpf: '99999999999',
        phone: '(21) 98888-0009',
        birthday: new Date('1994-11-30'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'juliana',
        email: 'juliana@amigosdobem.com',
        cpf: '10101010101',
        phone: '(21) 98888-0010',
        birthday: new Date('2000-08-19'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'thiago',
        email: 'thiago@amigosdobem.com',
        cpf: '20202020202',
        phone: '(21) 98888-0011',
        birthday: new Date('1992-01-27'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'amanda',
        email: 'amanda@amigosdobem.com',
        cpf: '30303030303',
        phone: '(21) 98888-0012',
        birthday: new Date('1997-10-04'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      // +20 visitantes / adotantes
      {
        username: 'beatriz',
        email: 'beatriz@amigosdobem.com',
        cpf: '40404040401',
        phone: '(21) 98888-0013',
        birthday: new Date('1999-02-10'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'gabriel',
        email: 'gabriel@amigosdobem.com',
        cpf: '40404040402',
        phone: '(21) 98888-0014',
        birthday: new Date('1996-06-18'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'larissa',
        email: 'larissa@amigosdobem.com',
        cpf: '40404040403',
        phone: '(21) 98888-0015',
        birthday: new Date('2001-09-23'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'matheus',
        email: 'matheus@amigosdobem.com',
        cpf: '40404040404',
        phone: '(21) 98888-0016',
        birthday: new Date('1995-12-07'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'patricia',
        email: 'patricia@amigosdobem.com',
        cpf: '40404040405',
        phone: '(21) 98888-0017',
        birthday: new Date('1991-04-29'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'rodrigo',
        email: 'rodrigo@amigosdobem.com',
        cpf: '40404040406',
        phone: '(21) 98888-0018',
        birthday: new Date('1993-08-14'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'vanessa',
        email: 'vanessa@amigosdobem.com',
        cpf: '40404040407',
        phone: '(21) 98888-0019',
        birthday: new Date('1998-11-02'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'diego',
        email: 'diego@amigosdobem.com',
        cpf: '40404040408',
        phone: '(21) 98888-0020',
        birthday: new Date('1997-01-19'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'natalia',
        email: 'natalia@amigosdobem.com',
        cpf: '40404040409',
        phone: '(21) 98888-0021',
        birthday: new Date('2000-03-25'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'felipe',
        email: 'felipe@amigosdobem.com',
        cpf: '40404040410',
        phone: '(21) 98888-0022',
        birthday: new Date('1994-07-08'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'carolina',
        email: 'carolina@amigosdobem.com',
        cpf: '40404040411',
        phone: '(21) 98888-0023',
        birthday: new Date('1999-10-16'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'gustavo',
        email: 'gustavo@amigosdobem.com',
        cpf: '40404040412',
        phone: '(21) 98888-0024',
        birthday: new Date('1996-05-30'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'isabela',
        email: 'isabela@amigosdobem.com',
        cpf: '40404040413',
        phone: '(21) 98888-0025',
        birthday: new Date('2002-02-12'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'henrique',
        email: 'henrique@amigosdobem.com',
        cpf: '40404040414',
        phone: '(21) 98888-0026',
        birthday: new Date('1990-09-09'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'leticia',
        email: 'leticia@amigosdobem.com',
        cpf: '40404040415',
        phone: '(21) 98888-0027',
        birthday: new Date('1998-04-03'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'leonardo',
        email: 'leonardo@amigosdobem.com',
        cpf: '40404040416',
        phone: '(21) 98888-0028',
        birthday: new Date('1995-08-21'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'renata',
        email: 'renata@amigosdobem.com',
        cpf: '40404040417',
        phone: '(21) 98888-0029',
        birthday: new Date('1993-12-28'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'vinicius',
        email: 'vinicius@amigosdobem.com',
        cpf: '40404040418',
        phone: '(21) 98888-0030',
        birthday: new Date('1997-06-15'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'aline',
        email: 'aline@amigosdobem.com',
        cpf: '40404040419',
        phone: '(21) 98888-0031',
        birthday: new Date('2001-11-11'),
        profile: 'ADOTANTE' as const,
        status: 'ATIVO' as const,
      },
      {
        username: 'pedro',
        email: 'pedro@amigosdobem.com',
        cpf: '40404040420',
        phone: '(21) 98888-0032',
        birthday: new Date('1994-03-06'),
        profile: 'ADOTANTE' as const,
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

    console.log(`${users.length} usuários de teste inseridos (senha: Senha@123)`);
  } finally {
    await prisma.$disconnect();
  }
}

seedUsers().catch((e) => {
  console.error(e);
  process.exit(1);
});