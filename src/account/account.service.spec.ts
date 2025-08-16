import { Test, TestingModule } from '@nestjs/testing';
import { AccountService } from './account.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';

const mockPrismaService = {
  account: {
    create: jest.fn(),
    findMany: jest.fn(),
    findUnique: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
};

describe('AccountService', () => {
  let service: AccountService;
  let prisma: typeof mockPrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AccountService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<AccountService>(AccountService);
    prisma = module.get(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new account', async () => {
      const createAccountDto: CreateAccountDto = {
        userId: '1',
        balance: 1000,
      };
      const account = { ...createAccountDto, id: '1', accountNumber: '1234567890', createdAt: new Date(), updatedAt: new Date() };
      prisma.account.create.mockResolvedValue(account);

      const result = await service.create(createAccountDto);
      expect(result).toEqual(account);
    });
  });

  describe('findAll', () => {
    it('should return an array of accounts', async () => {
      const accounts = [
        { id: '1', userId: '1', accountNumber: '1', balance: 1, createdAt: new Date(), updatedAt: new Date() },
        { id: '2', userId: '2', accountNumber: '2', balance: 2, createdAt: new Date(), updatedAt: new Date() },
      ];
      prisma.account.findMany.mockResolvedValue(accounts);

      const result = await service.findAll();
      expect(result).toEqual(accounts);
    });
  });

  describe('findOne', () => {
    it('should return a single account', async () => {
      const account = { id: '1', userId: '1', accountNumber: '1', balance: 1, createdAt: new Date(), updatedAt: new Date() };
      prisma.account.findUnique.mockResolvedValue(account);

      const result = await service.findOne('1');
      expect(result).toEqual(account);
    });
  });

  describe('update', () => {
    it('should update an account', async () => {
      const updateAccountDto: UpdateAccountDto = { balance: 2000 };
      const account = { id: '1', userId: '1', accountNumber: '1', balance: 2000, createdAt: new Date(), updatedAt: new Date() };
      prisma.account.update.mockResolvedValue(account);

      const result = await service.update('1', updateAccountDto);
      expect(result).toEqual(account);
    });
  });

  describe('remove', () => {
    it('should delete an account', async () => {
      prisma.account.delete.mockResolvedValue({} as any);
      const result = await service.remove('1');
      expect(result).toEqual({ message: 'Account deleted successfully' });
    });
  });
});
