import { Prisma } from '@prisma/client';
import { DevelopmentPlanRepository } from './development-plan.repository';
import { PrismaService } from '@database/prisma.service';
import { ConfigService } from '@nestjs/config';

jest.mock('@nestjs/config', () => ({
  ConfigService: jest.fn().mockImplementation(() => ({
    get: jest.fn().mockImplementation((key: string) => {
      switch (key) {
        case 'database':
          return {
            provider: 'mysql',
            host: 'localhost',
            port: '3306',
            database: 'talent',
            user: 'root',
            password: 'Ibmec@1989',
          };
        case 'DATABASE_URL':
          return 'mysql://root:Ibmec@1989@localhost:3306/talent';
        case 'MYSQL_HOST':
          return 'localhost';
        case 'MYSQL_PORT':
          return 3306;
        case 'MYSQL_USER':
          return 'root';
        case 'MYSQL_PASSWORD':
          return 'Ibmec@1989';
        case 'SERVICE_MASTERY_MYSQL_DATABASE':
          return 'talent';
        default:
          return null;
      }
    }),
  })),
}));

describe('DevelopmentPlanRepository', () => {
  let prisma: PrismaService;
  let repository: DevelopmentPlanRepository;
  let configService: ConfigService;

  beforeAll(async () => {
    // Create a mock instance of ConfigService
    configService = new ConfigService();
    prisma = new PrismaService(configService);
    repository = new DevelopmentPlanRepository(prisma);
  });

  // beforeEach(async () => {
  //   // Clear the database after each test
  //   await prisma.userIDP.deleteMany({
  //     where: {
  //       id: {
  //         gt: 0,
  //       },
  //     },
  //   });
  // });

  afterAll(async () => {
    // Disconnect Prisma Client
    await prisma.$disconnect();
  });

  it('should find one user individual development plan', async () => {
    const where: Prisma.UserIDPWhereUniqueInput = { id: 1 };
    const teste = await repository.findOne(where);
    expect(teste).toBeDefined();
    // expect(prisma.userIDP.findUnique).toHaveBeenCalledTimes(1);
  });
});
