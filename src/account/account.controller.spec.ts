import { Test, TestingModule } from '@nestjs/testing';
import { AccountController } from './account.controller';
import { AccountService } from './account.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAccountDto } from './dto/create-account.dto';
import { UpdateAccountDto } from './dto/update-account.dto';
import { NotFoundException } from '@nestjs/common';

const mockAccountService = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
};

describe('AccountController', () => {
  let controller: AccountController;
  let service: typeof mockAccountService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AccountController],
      providers: [
        {
          provide: AccountService,
          useValue: mockAccountService,
        },
        {
          provide: PrismaService,
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<AccountController>(AccountController);
    service = module.get(AccountService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a new account', async () => {
      const createAccountDto: CreateAccountDto = {
        userId: '1',
        balance: 1000,
      };
      const account = { ...createAccountDto, id: '1', accountNumber: '1234567890', createdAt: new Date(), updatedAt: new Date() };
      service.create.mockResolvedValue(account);

      const result = await controller.create(createAccountDto);
      expect(result).toEqual(account);
    });
  });

  describe('findAll', () => {
    it('should return an array of accounts', async () => {
      const accounts = [
        { id: '1', userId: '1', accountNumber: '1', balance: 1, createdAt: new Date(), updatedAt: new Date() },
        { id: '2', userId: '2', accountNumber: '2', balance: 2, createdAt: new Date(), updatedAt: new Date() },
      ];
      service.findAll.mockResolvedValue(accounts);

      const result = await controller.findAll();
      expect(result).toEqual(accounts);
    });
  });

  describe('findOne', () => {
    it('should return a single account', async () => {
      const account = { id: '1', userId: '1', accountNumber: '1', balance: 1, createdAt: new Date(), updatedAt: new Date() };
      service.findOne.mockResolvedValue(account);

      const result = await controller.findOne('1');
      expect(result).toEqual(account);
    });

    it('should throw not found exception if account not found', async () => {
        service.findOne.mockResolvedValue(null);
        await expect(controller.findOne('1')).rejects.toThrow(new NotFoundException('Account with ID 1 not found'));
    });
  });

  describe('update', () => {
    it('should update an account', async () => {
      const updateAccountDto: UpdateAccountDto = { balance: 2000 };
      const account = { id: '1', userId: '1', accountNumber: '1', balance: 2000, createdAt: new Date(), updatedAt: new Date() };
      service.update.mockResolvedValue(account);

      const result = await controller.update('1', updateAccountDto);
      expect(result).toEqual(account);
    });
  });

  describe('remove', () => {
    it('should delete an account', async () => {
      service.remove.mockResolvedValue({ message: 'Account deleted successfully' });
      const result = await controller.remove('1');
      expect(result).toEqual({ message: 'Account deleted successfully' });
    });
  });
});
