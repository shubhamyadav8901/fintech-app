import { Test, TestingModule } from '@nestjs/testing';
import { CreditCardService } from './credit-card.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCreditCardDto } from './dto/create-credit-card.dto';
import { UpdateCreditCardDto } from './dto/update-credit-card.dto';
import { NotFoundException } from '@nestjs/common';

const mockPrismaService = {
  creditCard: {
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

describe('CreditCardService', () => {
  let service: CreditCardService;
  let prisma: typeof mockPrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreditCardService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<CreditCardService>(CreditCardService);
    prisma = module.get(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new credit card', async () => {
      const createCreditCardDto: CreateCreditCardDto = {
        accountId: '1',
        creditLimit: 10000,
      };
      const account = { id: '1', user: { firstName: 'John', lastName: 'Doe' } };
      const creditCard = { ...createCreditCardDto, id: '1', cardNumber: '1', cardholderName: 'John Doe', expirationDate: '12/28', cvv: '123', availableCredit: 10000, createdAt: new Date(), updatedAt: new Date() };

      prisma.account.findUnique.mockResolvedValue(account as any);
      prisma.creditCard.create.mockResolvedValue(creditCard);

      const result = await service.create(createCreditCardDto);
      expect(result).toEqual(creditCard);
    });

    it('should throw not found exception if account does not exist', async () => {
        const createCreditCardDto: CreateCreditCardDto = {
            accountId: '1',
            creditLimit: 10000,
        };

        prisma.account.findUnique.mockResolvedValue(null);

        await expect(service.create(createCreditCardDto)).rejects.toThrow(new NotFoundException('Account with ID 1 not found'));
    });
  });

  describe('findAll', () => {
    it('should return an array of credit cards', async () => {
      const creditCards = [
        { id: '1', accountId: '1', creditLimit: 1, availableCredit: 1, cardNumber: '1', cardholderName: '1', expirationDate: '1', cvv: '1', createdAt: new Date(), updatedAt: new Date() },
        { id: '2', accountId: '2', creditLimit: 2, availableCredit: 2, cardNumber: '2', cardholderName: '2', expirationDate: '2', cvv: '2', createdAt: new Date(), updatedAt: new Date() },
      ];
      prisma.creditCard.findMany.mockResolvedValue(creditCards);

      const result = await service.findAll();
      expect(result).toEqual(creditCards);
    });
  });

  describe('findOne', () => {
    it('should return a single credit card', async () => {
        const creditCard = { id: '1', accountId: '1', creditLimit: 1, availableCredit: 1, cardNumber: '1', cardholderName: '1', expirationDate: '1', cvv: '1', createdAt: new Date(), updatedAt: new Date() };
      prisma.creditCard.findUnique.mockResolvedValue(creditCard);

      const result = await service.findOne('1');
      expect(result).toEqual(creditCard);
    });
  });

  describe('update', () => {
    it('should update a credit card', async () => {
      const updateCreditCardDto: UpdateCreditCardDto = { creditLimit: 20000 };
      const creditCard = { id: '1', accountId: '1', creditLimit: 20000, availableCredit: 1, cardNumber: '1', cardholderName: '1', expirationDate: '1', cvv: '1', createdAt: new Date(), updatedAt: new Date() };
      prisma.creditCard.update.mockResolvedValue(creditCard);

      const result = await service.update('1', updateCreditCardDto);
      expect(result).toEqual(creditCard);
    });
  });

  describe('remove', () => {
    it('should delete a credit card', async () => {
      prisma.creditCard.delete.mockResolvedValue({} as any);
      const result = await service.remove('1');
      expect(result).toEqual({ message: 'Credit card deleted successfully' });
    });
  });
});
