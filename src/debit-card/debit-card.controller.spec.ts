import { Test, TestingModule } from '@nestjs/testing';
import { DebitCardController } from './debit-card.controller';
import { DebitCardService } from './debit-card.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDebitCardDto } from './dto/create-debit-card.dto';
import { UpdateDebitCardDto } from './dto/update-debit-card.dto';
import { NotFoundException } from '@nestjs/common';

const mockDebitCardService = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
};

describe('DebitCardController', () => {
  let controller: DebitCardController;
  let service: typeof mockDebitCardService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DebitCardController],
      providers: [
        {
          provide: DebitCardService,
          useValue: mockDebitCardService,
        },
        {
          provide: PrismaService,
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<DebitCardController>(DebitCardController);
    service = module.get(DebitCardService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a new debit card', async () => {
      const createDebitCardDto: CreateDebitCardDto = {
        accountId: '1',
      };
      const debitCard = { ...createDebitCardDto, id: '1', cardNumber: '1', cardholderName: 'John Doe', expirationDate: '12/28', cvv: '123', createdAt: new Date(), updatedAt: new Date() };
      service.create.mockResolvedValue(debitCard);

      const result = await controller.create(createDebitCardDto);
      expect(result).toEqual(debitCard);
    });
  });

  describe('findAll', () => {
    it('should return an array of debit cards', async () => {
      const debitCards = [
        { id: '1', accountId: '1', cardNumber: '1', cardholderName: '1', expirationDate: '1', cvv: '1', createdAt: new Date(), updatedAt: new Date() },
        { id: '2', accountId: '2', cardNumber: '2', cardholderName: '2', expirationDate: '2', cvv: '2', createdAt: new Date(), updatedAt: new Date() },
      ];
      service.findAll.mockResolvedValue(debitCards);

      const result = await controller.findAll();
      expect(result).toEqual(debitCards);
    });
  });

  describe('findOne', () => {
    it('should return a single debit card', async () => {
        const debitCard = { id: '1', accountId: '1', cardNumber: '1', cardholderName: '1', expirationDate: '1', cvv: '1', createdAt: new Date(), updatedAt: new Date() };
      service.findOne.mockResolvedValue(debitCard);

      const result = await controller.findOne('1');
      expect(result).toEqual(debitCard);
    });

    it('should throw not found exception if debit card not found', async () => {
        service.findOne.mockResolvedValue(null);
        await expect(controller.findOne('1')).rejects.toThrow(new NotFoundException('Debit card with ID 1 not found'));
    });
  });

  describe('update', () => {
    it('should update a debit card', async () => {
      const updateDebitCardDto: UpdateDebitCardDto = {};
      const debitCard = { id: '1', accountId: '1', cardNumber: '1', cardholderName: '1', expirationDate: '1', cvv: '1', createdAt: new Date(), updatedAt: new Date() };
      service.update.mockResolvedValue(debitCard);

      const result = await controller.update('1', updateDebitCardDto);
      expect(result).toEqual(debitCard);
    });
  });

  describe('remove', () => {
    it('should delete a debit card', async () => {
      service.remove.mockResolvedValue({ message: 'Debit card deleted successfully' });
      const result = await controller.remove('1');
      expect(result).toEqual({ message: 'Debit card deleted successfully' });
    });
  });
});
