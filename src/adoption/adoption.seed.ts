import 'dotenv/config';
import { PrismaService } from '../prisma/prisma.service.js';
import { AdoptionService } from './adoption.service.js';
import { AdoptionStatus } from '../generated/prisma/enums.js';

export async function seedAdoptions(prisma: PrismaService) {
  const adoptionService = new AdoptionService(prisma);

  const adoptions = [
    // Usando IDs de ADOTANTE (8 a 32) e animais (1 a 25)
    {
      userId: 8,
      animalId: 1,
      status: AdoptionStatus.PENDENTE,
      observation: 'Solicitação de adoção do primeiro animal',
      adoptionDate: new Date('2026-10-01'),
    },
    {
      userId: 9,
      animalId: 2,
      status: AdoptionStatus.EM_ANALISE,
      observation: 'Solicitação de adoção do segundo animal',
      adoptionDate: new Date('2026-10-02'),
    },
    {
      userId: 10,
      animalId: 3,
      status: AdoptionStatus.PENDENTE,
      observation: 'Solicitação de adoção do terceiro animal',
      adoptionDate: new Date('2026-10-03'),
    },
    {
      userId: 11,
      animalId: 4,
      status: AdoptionStatus.APROVADO,
      observation: 'Adoção aprovada após entrevista e visita domiciliar',
      adoptionDate: new Date('2026-10-04'),
    },
    {
      userId: 12,
      animalId: 5,
      status: AdoptionStatus.EM_ANALISE,
      observation: 'Documentação em análise pela equipe do abrigo',
      adoptionDate: new Date('2026-10-05'),
    },
    {
      userId: 13,
      animalId: 6,
      status: AdoptionStatus.APROVADO,
      observation: 'Adoção concluída e termo assinado',
      adoptionDate: new Date('2026-10-06'),
    },
    {
      userId: 14,
      animalId: 7,
      status: AdoptionStatus.PENDENTE,
      observation: 'Aguardando confirmação de visita ao abrigo',
      adoptionDate: new Date('2026-10-07'),
    },
    {
      userId: 15,
      animalId: 8,
      status: AdoptionStatus.APROVADO,
      observation: 'Adotante com experiência prévia com cães',
      adoptionDate: new Date('2026-10-08'),
    },
    {
      userId: 16,
      animalId: 9,
      status: AdoptionStatus.EM_ANALISE,
      observation: 'Avaliação de compatibilidade com ambiente familiar',
      adoptionDate: new Date('2026-10-09'),
    },
    {
      userId: 17,
      animalId: 10,
      status: AdoptionStatus.APROVADO,
      observation: 'Adoção aprovada pela administração',
      adoptionDate: new Date('2026-10-10'),
    },
    {
      userId: 18,
      animalId: 11,
      status: AdoptionStatus.REJEITADO,
      observation: 'Espaço do imóvel incompatível com o porte do animal',
      adoptionDate: new Date('2026-10-11'),
    },
    {
      userId: 19,
      animalId: 12,
      status: AdoptionStatus.PENDENTE,
      observation: 'Solicitação inicial registrada no sistema',
      adoptionDate: new Date('2026-10-12'),
    },
    {
      userId: 20,
      animalId: 13,
      status: AdoptionStatus.APROVADO,
      observation: 'Adoção concluída com acompanhamento pós-adoção agendado',
      adoptionDate: new Date('2026-10-13'),
    },
    {
      userId: 21,
      animalId: 14,
      status: AdoptionStatus.CANCELADO,
      observation: 'Solicitação cancelada a pedido do interessado',
      adoptionDate: new Date('2026-10-14'),
    },
    {
      userId: 22,
      animalId: 15,
      status: AdoptionStatus.EM_ANALISE,
      observation: 'Aguardando parecer veterinário e da equipe',
      adoptionDate: new Date('2026-10-15'),
    },
    {
      userId: 23,
      animalId: 16,
      status: AdoptionStatus.APROVADO,
      observation: 'Adoção aprovada e retirada programada',
      adoptionDate: new Date('2026-10-16'),
    },
    {
      userId: 24,
      animalId: 17,
      status: AdoptionStatus.PENDENTE,
      observation: 'Aguardando preenchimento do questionário pré-adoção',
      adoptionDate: new Date('2026-10-17'),
    },
    {
      userId: 25,
      animalId: 18,
      status: AdoptionStatus.APROVADO,
      observation: 'Adoção concluída com sucesso',
      adoptionDate: new Date('2026-10-18'),
    },
    {
      userId: 26,
      animalId: 19,
      status: AdoptionStatus.REJEITADO,
      observation: 'Falta de telas de proteção para o perfil do animal',
      adoptionDate: new Date('2026-10-19'),
    },
    {
      userId: 27,
      animalId: 20,
      status: AdoptionStatus.EM_ANALISE,
      observation: 'Equipe avaliando histórico de visitas ao abrigo',
      adoptionDate: new Date('2026-10-20'),
    },
    {
      userId: 28,
      animalId: 21,
      status: AdoptionStatus.APROVADO,
      observation: 'Adoção aprovada pela coordenação',
      adoptionDate: new Date('2026-10-21'),
    },
    {
      userId: 29,
      animalId: 22,
      status: AdoptionStatus.PENDENTE,
      observation: 'Solicitação aguardando agendamento de entrevista',
      adoptionDate: new Date('2026-10-22'),
    },
    {
      userId: 30,
      animalId: 23,
      status: AdoptionStatus.APROVADO,
      observation: 'Adoção finalizada e documento arquivado',
      adoptionDate: new Date('2026-10-23'),
    },
    {
      userId: 31,
      animalId: 24,
      status: AdoptionStatus.CANCELADO,
      observation: 'Candidato desistiu antes da conclusão do processo',
      adoptionDate: new Date('2026-10-24'),
    },
    {
      userId: 32,
      animalId: 25,
      status: AdoptionStatus.EM_ANALISE,
      observation: 'Análise de compatibilidade com outros pets da casa',
      adoptionDate: new Date('2026-10-25'),
    },
  ];

  for (const adoption of adoptions) {
    try {
      const existingAdoption = await prisma.adoption.findFirst({
        where: {
          userId: adoption.userId,
          animalId: adoption.animalId,
        },
      });

      if (existingAdoption) {
        console.log(
          `Adoção já existe para userId ${adoption.userId} e animalId ${adoption.animalId}`,
        );
        continue;
      }

      const adoptionInProgress = await prisma.adoption.findFirst({
        where: {
          userId: adoption.userId,
          status: {
            in: [AdoptionStatus.PENDENTE, AdoptionStatus.EM_ANALISE],
          },
        },
      });

      if (adoptionInProgress) {
        console.log(
          `Usuário ${adoption.userId} já possui uma adoção em andamento`,
        );
        continue;
      }

      await adoptionService.create(adoption);
      console.log(
        `Adoção criada: usuário ${adoption.userId}, animal ${adoption.animalId}`,
      );
    } catch (err) {
      console.error(
        `Erro ao criar adoção (userId: ${adoption.userId}, animalId: ${adoption.animalId}):`,
        err,
      );
    }
  }
}

async function run() {
  const prisma = new PrismaService();
  await prisma.$connect();

  try {
    await seedAdoptions(prisma);
  } finally {
    await prisma.$disconnect();
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});