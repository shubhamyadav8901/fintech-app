import { Test, TestingModule } from '@nestjs/testing';
import { LoanController } from './loan.controller';
import { LoanService } from './loan.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLoanDto } from './dto/create-loan.dto';
import { UpdateLoanDto } from './dto/update-loan.dto';
import { LoanStatus } from '@prisma/client';
import { NotFoundException } from '@nestjs/common';

const mockLoanService = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
};

describe('LoanController', () => {
  let controller: LoanController;
  let service: typeof mockLoanService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LoanController],
      providers: [
        {
          provide: LoanService,
          useValue: mockLoanService,
        },
        {
          provide: PrismaService,
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<LoanController>(LoanController);
    service = module.get(LoanService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a new loan', async () => {
      const createLoanDto: CreateLoanDto = {
        userId: '1',
        amount: 5000,
        term: 12,
      };
      const loan = { ...createLoanDto, id: '1', interestRate: 0.05, status: LoanStatus.PENDING, createdAt: new Date(), updatedAt: new Date() };
      service.create.mockResolvedValue(loan);

      const result = await controller.create(createLoanDto);
      expect(result).toEqual(loan);
    });
  });

  describe('findAll', () => {
    it('should return an array of loans', async () => {
      const loans = [
        { id: '1', userId: '1', amount: 1, interestRate: 1, term: 1, status: LoanStatus.PENDING, createdAt: new Date(), updatedAt: new Date() },
        { id: '2', userId: '2', amount: 2, interestRate: 2, term: 2, status: LoanStatus.APPROVED, createdAt: new Date(), updatedAt: new Date() },
      ];
      service.findAll.mockResolvedValue(loans);

      const result = await controller.findAll();
      expect(result).toEqual(loans);
    });
  });

  describe('findOne', () => {
    it('should return a single loan', async () => {
      const loan = { id: '1', userId: '1', amount: 1, interestRate: 1, term: 1, status: LoanStatus.PENDING, createdAt: new Date(), updatedAt: new Date() };
      service.findOne.mockResolvedValue(loan);

      const result = await controller.findOne('1');
      expect(result).toEqual(loan);
    });

    it('should throw not found exception if loan not found', async () => {
        service.findOne.mockResolvedValue(null);
        await expect(controller.findOne('1')).rejects.toThrow(new NotFoundException('Loan with ID 1 not found'));
    });
  });

  describe('update', () => {
    it('should update a loan', async () => {
      const updateLoanDto: UpdateLoanDto = { status: LoanStatus.APPROVED };
      const loan = { id: '1', userId: '1', amount: 1, interestRate: 1, term: 1, status: LoanStatus.APPROVED, createdAt: new Date(), updatedAt: new Date() };
      service.update.mockResolvedValue(loan);

      const result = await controller.update('1', updateLoanDto);
      expect(result).toEqual(loan);
    });
  });

  describe('remove', () => {
    it('should delete a loan', async () => {
      service.remove.mockResolvedValue({ message: 'Loan deleted successfully' });
      const result = await controller.remove('1');
      expect(result).toEqual({ message: 'Loan deleted successfully' });
    });
  });
});
