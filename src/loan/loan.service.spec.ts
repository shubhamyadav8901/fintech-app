import { Test, TestingModule } from '@nestjs/testing';
import { LoanService } from './loan.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLoanDto } from './dto/create-loan.dto';
import { UpdateLoanDto } from './dto/update-loan.dto';
import { LoanStatus, TransactionType } from '@prisma/client';
import { NotFoundException } from '@nestjs/common';

const mockPrismaService = {
  loan: {
    create: jest.fn(),
    findMany: jest.fn(),
    findUnique: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
  account: {
    findMany: jest.fn(),
    update: jest.fn(),
  },
  transaction: {
    create: jest.fn(),
  },
  $transaction: jest.fn().mockImplementation(async (callback) => {
    return await callback(mockPrismaService);
  }),
};

describe('LoanService', () => {
  let service: LoanService;
  let prisma: typeof mockPrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LoanService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<LoanService>(LoanService);
    prisma = module.get(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new loan', async () => {
      const createLoanDto: CreateLoanDto = {
        userId: '1',
        amount: 5000,
        term: 12,
      };
      const loan = { ...createLoanDto, id: '1', interestRate: 0.05, status: LoanStatus.PENDING, createdAt: new Date(), updatedAt: new Date() };
      prisma.loan.create.mockResolvedValue(loan);

      const result = await service.create(createLoanDto);
      expect(result).toEqual(loan);
    });
  });

  describe('findAll', () => {
    it('should return an array of loans', async () => {
      const loans = [
        { id: '1', userId: '1', amount: 1, interestRate: 1, term: 1, status: LoanStatus.PENDING, createdAt: new Date(), updatedAt: new Date() },
        { id: '2', userId: '2', amount: 2, interestRate: 2, term: 2, status: LoanStatus.APPROVED, createdAt: new Date(), updatedAt: new Date() },
      ];
      prisma.loan.findMany.mockResolvedValue(loans);

      const result = await service.findAll();
      expect(result).toEqual(loans);
    });
  });

  describe('findOne', () => {
    it('should return a single loan', async () => {
      const loan = { id: '1', userId: '1', amount: 1, interestRate: 1, term: 1, status: LoanStatus.PENDING, createdAt: new Date(), updatedAt: new Date() };
      prisma.loan.findUnique.mockResolvedValue(loan);

      const result = await service.findOne('1');
      expect(result).toEqual(loan);
    });
  });

  describe('update', () => {
    it('should update a loan status and deposit funds if approved', async () => {
      const updateLoanDto: UpdateLoanDto = { status: LoanStatus.APPROVED };
      const loan = { id: '1', userId: '1', amount: 5000, interestRate: 0.05, term: 12, status: LoanStatus.APPROVED, createdAt: new Date(), updatedAt: new Date() };
      const account = { id: '1', balance: 1000, userId: '1', accountNumber: '1', createdAt: new Date(), updatedAt: new Date() };

      prisma.loan.update.mockResolvedValue(loan);
      prisma.account.findMany.mockResolvedValue([account]);
      prisma.account.update.mockResolvedValue({ ...account, balance: 6000 });
      prisma.transaction.create.mockResolvedValue({} as any);

      const result = await service.update('1', updateLoanDto);
      expect(result).toEqual(loan);
    });

    it('should throw not found if no accounts found for user', async () => {
        const updateLoanDto: UpdateLoanDto = { status: LoanStatus.APPROVED };
        const loan = { id: '1', userId: '1', amount: 5000, interestRate: 0.05, term: 12, status: LoanStatus.APPROVED, createdAt: new Date(), updatedAt: new Date() };

        prisma.loan.update.mockResolvedValue(loan);
        prisma.account.findMany.mockResolvedValue([]);

        await expect(service.update('1', updateLoanDto)).rejects.toThrow(new NotFoundException('No accounts found for user with ID 1'));
    });
  });

  describe('remove', () => {
    it('should delete a loan', async () => {
      prisma.loan.delete.mockResolvedValue({} as any);
      const result = await service.remove('1');
      expect(result).toEqual({ message: 'Loan deleted successfully' });
    });
  });
});
