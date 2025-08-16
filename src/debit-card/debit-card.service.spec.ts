import { Test, TestingModule } from '@nestjs/testing';
import { DebitCardService } from './debit-card.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDebitCardDto } from './dto/create-debit-card.dto';
import { UpdateDebitCardDto } from './dto/update-debit-card.dto';
import { NotFoundException } from '@nestjs/common';

const mockPrismaService = {
  debitCard: {
    create: jest.fn(),
    findMany: jest.fn(),
    findUnique: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
  account: {
    findUnique: jest.fn(),
  },
};

describe('DebitCardService', () => {
  let service: DebitCardService;
  let prisma: typeof mockPrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DebitCardService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<DebitCardService>(DebitCardService);
    prisma = module.get(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new debit card', async () => {
      const createDebitCardDto: CreateDebitCardDto = {
        accountId: '1',
      };
      const account = { id: '1', user: { firstName: 'John', lastName: 'Doe' } };
      const debitCard = { ...createDebitCardDto, id: '1', cardNumber: '1', cardholderName: 'John Doe', expirationDate: '12/28', cvv: '123', createdAt: new Date(), updatedAt: new Date() };

      prisma.account.findUnique.mockResolvedValue(account as any);
      prisma.debitCard.create.mockResolvedValue(debitCard);

      const result = await service.create(createDebitCardDto);
      expect(result).toEqual(debitCard);
    });

    it('should throw not found exception if account does not exist', async () => {
        const createDebitCardDto: CreateDebitCardDto = {
            accountId: '1',
        };

        prisma.account.findUnique.mockResolvedValue(null);

        await expect(service.create(createDebitCardDto)).rejects.toThrow(new NotFoundException('Account with ID 1 not found'));
    });
  });

  describe('findAll', () => {
    it('should return an array of debit cards', async () => {
      const debitCards = [
        { id: '1', accountId: '1', cardNumber: '1', cardholderName: '1', expirationDate: '1', cvv: '1', createdAt: new Date(), updatedAt: new Date() },
        { id: '2', accountId: '2', cardNumber: '2', cardholderName: '2', expirationDate: '2', cvv: '2', createdAt: new Date(), updatedAt: new Date() },
      ];
      prisma.debitCard.findMany.mockResolvedValue(debitCards);

      const result = await service.findAll();
      expect(result).toEqual(debitCards);
    });
  });

  describe('findOne', () => {
    it('should return a single debit card', async () => {
        const debitCard = { id: '1', accountId: '1', cardNumber: '1', cardholderName: '1', expirationDate: '1', cvv: '1', createdAt: new Date(), updatedAt: new Date() };
      prisma.debitCard.findUnique.mockResolvedValue(debitCard);

      const result = await service.findOne('1');
      expect(result).toEqual(debitCard);
    });
  });

  describe('update', () => {
    it('should update a debit card', async () => {
      const updateDebitCardDto: UpdateDebitCardDto = {};
      const debitCard = { id: '1', accountId: '1', cardNumber: '1', cardholderName: '1', expirationDate: '1', cvv: '1', createdAt: new Date(), updatedAt: new Date() };
      prisma.debitCard.update.mockResolvedValue(debitCard);

      const result = await service.update('1', updateDebitCardDto);
      expect(result).toEqual(debitCard);
    });
  });

  describe('remove', () => {
    it('should delete a debit card', async () => {
      prisma.debitCard.delete.mockResolvedValue({} as any);
      const result = await service.remove('1');
      expect(result).toEqual({ message: 'Debit card deleted successfully' });
    });
  });
});
