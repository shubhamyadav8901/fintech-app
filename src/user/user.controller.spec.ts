import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { NotFoundException } from '@nestjs/common';

const mockUserService = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
};

describe('UserController', () => {
  let controller: UserController;
  let service: typeof mockUserService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserController],
      providers: [
        {
          provide: UserService,
          useValue: mockUserService,
        },
        {
          provide: PrismaService,
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<UserController>(UserController);
    service = module.get(UserService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should create a new user', async () => {
      const createUserDto: CreateUserDto = {
        email: 'test@example.com',
        password: 'password123',
        firstName: 'John',
        lastName: 'Doe',
      };
      const user = { ...createUserDto, id: '1', createdAt: new Date(), updatedAt: new Date() };
      service.create.mockResolvedValue(user);

      const result = await controller.create(createUserDto);
      expect(result).toEqual(user);
    });
  });

  describe('findAll', () => {
    it('should return an array of users', async () => {
      const users = [
        { id: '1', email: 'test1@example.com', password: 'p1', firstName: 'J1', lastName: 'D1', createdAt: new Date(), updatedAt: new Date() },
        { id: '2', email: 'test2@example.com', password: 'p2', firstName: 'J2', lastName: 'D2', createdAt: new Date(), updatedAt: new Date() },
      ];
      service.findAll.mockResolvedValue(users);

      const result = await controller.findAll();
      expect(result).toEqual(users);
    });
  });

  describe('findOne', () => {
    it('should return a single user', async () => {
      const user = { id: '1', email: 'test1@example.com', password: 'p1', firstName: 'J1', lastName: 'D1', createdAt: new Date(), updatedAt: new Date() };
      service.findOne.mockResolvedValue(user);

      const result = await controller.findOne('1');
      expect(result).toEqual(user);
    });

    it('should throw not found exception if user not found', async () => {
        service.findOne.mockResolvedValue(null);
        await expect(controller.findOne('1')).rejects.toThrow(new NotFoundException('User with ID 1 not found'));
    });
  });

  describe('update', () => {
    it('should update a user', async () => {
      const updateUserDto: UpdateUserDto = { firstName: 'Jane' };
      const user = { id: '1', email: 'test1@example.com', password: 'p1', firstName: 'Jane', lastName: 'D1', createdAt: new Date(), updatedAt: new Date() };
      service.update.mockResolvedValue(user);

      const result = await controller.update('1', updateUserDto);
      expect(result).toEqual(user);
    });
  });

  describe('remove', () => {
    it('should delete a user', async () => {
      service.remove.mockResolvedValue({ message: 'User deleted successfully' });
      const result = await controller.remove('1');
      expect(result).toEqual({ message: 'User deleted successfully' });
    });
  });
});
