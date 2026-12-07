import { PrismaService } from '../prisma/prisma.service.js';

const prisma = new PrismaService();

export async function seedRaces() {
  await prisma.$connect();

  try {
    const races = [
      // 5 originais (IDs 1 a 5)
      { name: 'SRD (Vira-lata)', size: 'MEDIO' as const, speciesId: 1 },
      { name: 'Tabby Cinza', size: 'PEQUENO' as const, speciesId: 2 },
      { name: 'Mini Lop', size: 'PEQUENO' as const, speciesId: 3 },
      { name: 'Abissínio', size: 'PEQUENO' as const, speciesId: 4 },
      { name: 'Sírio', size: 'PEQUENO' as const, speciesId: 5 },

      // +40 raças de Cachorro (speciesId: 1)
      { name: 'Labrador Retriever', size: 'GRANDE' as const, speciesId: 1 },
      { name: 'Golden Retriever', size: 'GRANDE' as const, speciesId: 1 },
      { name: 'Pastor Alemão', size: 'GRANDE' as const, speciesId: 1 },
      { name: 'Poodle Toy', size: 'PEQUENO' as const, speciesId: 1 },
      { name: 'Poodle Médio', size: 'MEDIO' as const, speciesId: 1 },
      { name: 'Bulldog Francês', size: 'PEQUENO' as const, speciesId: 1 },
      { name: 'Bulldog Inglês', size: 'MEDIO' as const, speciesId: 1 },
      { name: 'Beagle', size: 'MEDIO' as const, speciesId: 1 },
      { name: 'Shih Tzu', size: 'PEQUENO' as const, speciesId: 1 },
      { name: 'Yorkshire Terrier', size: 'PEQUENO' as const, speciesId: 1 },
      { name: 'Pinscher Miniatura', size: 'PEQUENO' as const, speciesId: 1 },
      { name: 'Dachshund (Salsicha)', size: 'PEQUENO' as const, speciesId: 1 },
      { name: 'Rottweiler', size: 'GRANDE' as const, speciesId: 1 },
      { name: 'Boxer', size: 'GRANDE' as const, speciesId: 1 },
      { name: 'Husky Siberiano', size: 'GRANDE' as const, speciesId: 1 },
      { name: 'Border Collie', size: 'MEDIO' as const, speciesId: 1 },
      { name: 'Cocker Spaniel Inglês', size: 'MEDIO' as const, speciesId: 1 },
      { name: 'Lhasa Apso', size: 'PEQUENO' as const, speciesId: 1 },
      { name: 'Maltês', size: 'PEQUENO' as const, speciesId: 1 },
      { name: 'Pug', size: 'PEQUENO' as const, speciesId: 1 },
      { name: 'Chihuahua', size: 'PEQUENO' as const, speciesId: 1 },
      { name: 'Spitz Alemão (Lulu)', size: 'PEQUENO' as const, speciesId: 1 },
      { name: 'Dálmata', size: 'GRANDE' as const, speciesId: 1 },
      { name: 'Dobermann', size: 'GRANDE' as const, speciesId: 1 },
      { name: 'Pit Bull Terrier', size: 'MEDIO' as const, speciesId: 1 },
      { name: 'Staffordshire Bull Terrier', size: 'MEDIO' as const, speciesId: 1 },
      { name: 'Fila Brasileiro', size: 'GRANDE' as const, speciesId: 1 },
      { name: 'Dogue Alemão', size: 'GRANDE' as const, speciesId: 1 },
      { name: 'São Bernardo', size: 'GRANDE' as const, speciesId: 1 },
      { name: 'Bernese Mountain Dog', size: 'GRANDE' as const, speciesId: 1 },
      { name: 'Akita Inu', size: 'GRANDE' as const, speciesId: 1 },
      { name: 'Shiba Inu', size: 'MEDIO' as const, speciesId: 1 },
      { name: 'Chow Chow', size: 'MEDIO' as const, speciesId: 1 },
      { name: 'Shar Pei', size: 'MEDIO' as const, speciesId: 1 },
      { name: 'Schnauzer Miniatura', size: 'PEQUENO' as const, speciesId: 1 },
      { name: 'Jack Russell Terrier', size: 'PEQUENO' as const, speciesId: 1 },
      { name: 'Basset Hound', size: 'MEDIO' as const, speciesId: 1 },
      { name: 'Weimaraner', size: 'GRANDE' as const, speciesId: 1 },
      { name: 'Whippet', size: 'MEDIO' as const, speciesId: 1 },
      { name: 'Pastor Australiano', size: 'MEDIO' as const, speciesId: 1 },

      // +25 raças de Gato (speciesId: 2)
      { name: 'SRD (Gato)', size: 'PEQUENO' as const, speciesId: 2 },
      { name: 'Siamês', size: 'PEQUENO' as const, speciesId: 2 },
      { name: 'Persa', size: 'PEQUENO' as const, speciesId: 2 },
      { name: 'Maine Coon', size: 'MEDIO' as const, speciesId: 2 },
      { name: 'Ragdoll', size: 'MEDIO' as const, speciesId: 2 },
      { name: 'Bengal', size: 'MEDIO' as const, speciesId: 2 },
      { name: 'Sphynx', size: 'PEQUENO' as const, speciesId: 2 },
      { name: 'British Shorthair', size: 'MEDIO' as const, speciesId: 2 },
      { name: 'Scottish Fold', size: 'PEQUENO' as const, speciesId: 2 },
      { name: 'Angorá Turco', size: 'PEQUENO' as const, speciesId: 2 },
      { name: 'Abissínio (Gato)', size: 'PEQUENO' as const, speciesId: 2 },
      { name: 'Azul Russo', size: 'PEQUENO' as const, speciesId: 2 },
      { name: 'Birmanês', size: 'MEDIO' as const, speciesId: 2 },
      { name: 'Himalaio', size: 'PEQUENO' as const, speciesId: 2 },
      { name: 'Norueguês da Floresta', size: 'MEDIO' as const, speciesId: 2 },
      { name: 'Siberiano', size: 'MEDIO' as const, speciesId: 2 },
      { name: 'Exótico de Pelo Curto', size: 'PEQUENO' as const, speciesId: 2 },
      { name: 'Devon Rex', size: 'PEQUENO' as const, speciesId: 2 },
      { name: 'Cornish Rex', size: 'PEQUENO' as const, speciesId: 2 },
      { name: 'Chartreux', size: 'MEDIO' as const, speciesId: 2 },
      { name: 'Manx', size: 'PEQUENO' as const, speciesId: 2 },
      { name: 'Munchkin', size: 'PEQUENO' as const, speciesId: 2 },
      { name: 'Savannah', size: 'MEDIO' as const, speciesId: 2 },
      { name: 'Oriental Shorthair', size: 'PEQUENO' as const, speciesId: 2 },
      { name: 'Tonquinês', size: 'PEQUENO' as const, speciesId: 2 },

      // +15 raças de Coelho (speciesId: 3)
      { name: 'Holland Lop', size: 'PEQUENO' as const, speciesId: 3 },
      { name: 'Lionhead (Cabeça de Leão)', size: 'PEQUENO' as const, speciesId: 3 },
      { name: 'Netherland Dwarf (Anão Holandês)', size: 'PEQUENO' as const, speciesId: 3 },
      { name: 'Mini Rex', size: 'PEQUENO' as const, speciesId: 3 },
      { name: 'Rex Padrão', size: 'MEDIO' as const, speciesId: 3 },
      { name: 'Fuzzy Lop', size: 'PEQUENO' as const, speciesId: 3 },
      { name: 'Angorá Inglês', size: 'MEDIO' as const, speciesId: 3 },
      { name: 'Angorá Francês', size: 'MEDIO' as const, speciesId: 3 },
      { name: 'Gigante de Flandres', size: 'GRANDE' as const, speciesId: 3 },
      { name: 'Nova Zelândia Branco', size: 'MEDIO' as const, speciesId: 3 },
      { name: 'Califórnia', size: 'MEDIO' as const, speciesId: 3 },
      { name: 'Hotot Anão', size: 'PEQUENO' as const, speciesId: 3 },
      { name: 'Holandês (Dutch)', size: 'PEQUENO' as const, speciesId: 3 },
      { name: 'Borboleta Inglês', size: 'MEDIO' as const, speciesId: 3 },
      { name: 'Polonês', size: 'PEQUENO' as const, speciesId: 3 },

      // +12 raças de Porquinho-da-índia (speciesId: 4)
      { name: 'Inglês (Pelo Curto)', size: 'PEQUENO' as const, speciesId: 4 },
      { name: 'Peruano', size: 'PEQUENO' as const, speciesId: 4 },
      { name: 'Sheltie (Silkie)', size: 'PEQUENO' as const, speciesId: 4 },
      { name: 'Coronet', size: 'PEQUENO' as const, speciesId: 4 },
      { name: 'Texel', size: 'PEQUENO' as const, speciesId: 4 },
      { name: 'Merino', size: 'PEQUENO' as const, speciesId: 4 },
      { name: 'Teddy', size: 'PEQUENO' as const, speciesId: 4 },
      { name: 'Rex (Porquinho)', size: 'PEQUENO' as const, speciesId: 4 },
      { name: 'Skinny Pig (Sem Pelo)', size: 'PEQUENO' as const, speciesId: 4 },
      { name: 'Baldwin', size: 'PEQUENO' as const, speciesId: 4 },
      { name: 'Cristado Inglês', size: 'PEQUENO' as const, speciesId: 4 },
      { name: 'Himalaio (Porquinho)', size: 'PEQUENO' as const, speciesId: 4 },

      // +8 raças / variedades de Hamster (speciesId: 5)
      { name: 'Anão Russo Campbell', size: 'PEQUENO' as const, speciesId: 5 },
      { name: 'Anão Russo Winter White', size: 'PEQUENO' as const, speciesId: 5 },
      { name: 'Roborovski', size: 'PEQUENO' as const, speciesId: 5 },
      { name: 'Chinês', size: 'PEQUENO' as const, speciesId: 5 },
      { name: 'Sírio Pelo Longo (Teddy Bear)', size: 'PEQUENO' as const, speciesId: 5 },
      { name: 'Sírio Banded', size: 'PEQUENO' as const, speciesId: 5 },
      { name: 'Sírio Satin', size: 'PEQUENO' as const, speciesId: 5 },
      { name: 'Anão Russo Safira', size: 'PEQUENO' as const, speciesId: 5 },
    ];

    await prisma.race.deleteMany({});

    await prisma.race.createMany({
      data: races,
    });

    console.log(`${races.length} raças foram inseridas com sucesso!`);
  } finally {
    await prisma.$disconnect();
  }
}

seedRaces().catch((e) => {
  console.error(e);
  process.exit(1);
});