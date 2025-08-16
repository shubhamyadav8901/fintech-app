import { Test, TestingModule } from '@nestjs/testing';
import { CreditCardController } from './credit-card.controller';
import { CreditCardService } from './credit-card.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCreditCardDto } from './dto/create-credit-card.dto';
import { UpdateCreditCardDto } from './dto/update-credit-card.dto';
import { NotFoundException } from '@nestjs/common';

const mockCreditCardService = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
};

describe('CreditCardController', () => {
  let controller: CreditCardController;
  let service: typeof mockCreditCardService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CreditCardController],
      providers: [
        {
          provide: CreditCardService,
          useValue: mockCreditCardService,
        },
        {
          provide: PrismaService,
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<CreditCardController>(CreditCardController);
    service = module.get(CreditCardService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a new credit card', async () => {
      const createCreditCardDto: CreateCreditCardDto = {
        accountId: '1',
        creditLimit: 10000,
      };
      const creditCard = { ...createCreditCardDto, id: '1', cardNumber: '1', cardholderName: 'John Doe', expirationDate: '12/28', cvv: '123', availableCredit: 10000, createdAt: new Date(), updatedAt: new Date() };
      service.create.mockResolvedValue(creditCard);

      const result = await controller.create(createCreditCardDto);
      expect(result).toEqual(creditCard);
    });
  });

  describe('findAll', () => {
    it('should return an array of credit cards', async () => {
      const creditCards = [
        { id: '1', accountId: '1', creditLimit: 1, availableCredit: 1, cardNumber: '1', cardholderName: '1', expirationDate: '1', cvv: '1', createdAt: new Date(), updatedAt: new Date() },
        { id: '2', accountId: '2', creditLimit: 2, availableCredit: 2, cardNumber: '2', cardholderName: '2', expirationDate: '2', cvv: '2', createdAt: new Date(), updatedAt: new Date() },
      ];
      service.findAll.mockResolvedValue(creditCards);

      const result = await controller.findAll();
      expect(result).toEqual(creditCards);
    });
  });

  describe('findOne', () => {
    it('should return a single credit card', async () => {
        const creditCard = { id: '1', accountId: '1', creditLimit: 1, availableCredit: 1, cardNumber: '1', cardholderName: '1', expirationDate: '1', cvv: '1', createdAt: new Date(), updatedAt: new Date() };
      service.findOne.mockResolvedValue(creditCard);

      const result = await controller.findOne('1');
      expect(result).toEqual(creditCard);
    });

    it('should throw not found exception if credit card not found', async () => {
        service.findOne.mockResolvedValue(null);
        await expect(controller.findOne('1')).rejects.toThrow(new NotFoundException('Credit card with ID 1 not found'));
    });
  });

  describe('update', () => {
    it('should update a credit card', async () => {
      const updateCreditCardDto: UpdateCreditCardDto = { creditLimit: 20000 };
      const creditCard = { id: '1', accountId: '1', creditLimit: 20000, availableCredit: 1, cardNumber: '1', cardholderName: '1', expirationDate: '1', cvv: '1', createdAt: new Date(), updatedAt: new Date() };
      service.update.mockResolvedValue(creditCard);

      const result = await controller.update('1', updateCreditCardDto);
      expect(result).toEqual(creditCard);
    });
  });

  describe('remove', () => {
    it('should delete a credit card', async () => {
      service.remove.mockResolvedValue({ message: 'Credit card deleted successfully' });
      const result = await controller.remove('1');
      expect(result).toEqual({ message: 'Credit card deleted successfully' });
    });
  });
});
