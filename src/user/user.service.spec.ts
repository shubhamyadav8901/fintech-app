import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from './user.service';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';

jest.mock('bcrypt', () => ({
  hash: jest.fn(),
}));

const mockPrismaService = {
  user: {
    create: jest.fn(),
    findMany: jest.fn(),
    findUnique: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  },
};

describe('UserService', () => {
  let service: UserService;
  let prisma: typeof mockPrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = module.get<UserService>(UserService);
    prisma = module.get(PrismaService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new user', async () => {
      const createUserDto: CreateUserDto = {
        email: 'test@example.com',
        password: 'password123',
        firstName: 'John',
        lastName: 'Doe',
      };
      const hashedPassword = 'hashedPassword';
      const user = { ...createUserDto, id: '1', createdAt: new Date(), updatedAt: new Date(), password: hashedPassword };

      (bcrypt.hash as jest.Mock).mockResolvedValue(hashedPassword);
      prisma.user.create.mockResolvedValue(user);

      const result = await service.create(createUserDto);
      const { password, ...expectedResult } = user;

      expect(result).toEqual(expectedResult);
    });
  });

  describe('findAll', () => {
    it('should return an array of users', async () => {
      const users = [
        { id: '1', email: 'test1@example.com', password: 'p1', firstName: 'J1', lastName: 'D1', createdAt: new Date(), updatedAt: new Date() },
        { id: '2', email: 'test2@example.com', password: 'p2', firstName: 'J2', lastName: 'D2', createdAt: new Date(), updatedAt: new Date() },
      ];
      prisma.user.findMany.mockResolvedValue(users);

      const result = await service.findAll();
      const expectedResult = users.map(user => {
        const { password, ...rest } = user;
        return rest;
      });

      expect(result).toEqual(expectedResult);
    });
  });

  describe('findOne', () => {
    it('should return a single user', async () => {
      const user = { id: '1', email: 'test1@example.com', password: 'p1', firstName: 'J1', lastName: 'D1', createdAt: new Date(), updatedAt: new Date() };
      prisma.user.findUnique.mockResolvedValue(user);

      const result = await service.findOne('1');
      const { password, ...expectedResult } = user;

      expect(result).toEqual(expectedResult);
    });

    it('should return null if user not found', async () => {
      prisma.user.findUnique.mockResolvedValue(null);
      const result = await service.findOne('1');
      expect(result).toBeNull();
    });
  });

  describe('update', () => {
    it('should update a user', async () => {
      const updateUserDto: UpdateUserDto = { firstName: 'Jane' };
      const user = { id: '1', email: 'test1@example.com', password: 'p1', firstName: 'Jane', lastName: 'D1', createdAt: new Date(), updatedAt: new Date() };
      prisma.user.update.mockResolvedValue(user);

      const result = await service.update('1', updateUserDto);
      const { password, ...expectedResult } = user;

      expect(result).toEqual(expectedResult);
    });

    it('should hash password if provided', async () => {
        const updateUserDto: UpdateUserDto = { password: 'newPassword' };
        const hashedPassword = 'hashedNewPassword';
        const user = { id: '1', email: 'test1@example.com', password: hashedPassword, firstName: 'J1', lastName: 'D1', createdAt: new Date(), updatedAt: new Date() };

        (bcrypt.hash as jest.Mock).mockResolvedValue(hashedPassword);
        prisma.user.update.mockResolvedValue(user);

        const result = await service.update('1', updateUserDto);
        const { password, ...expectedResult } = user;

        expect(result).toEqual(expectedResult);
      });
  });

  describe('remove', () => {
    it('should delete a user', async () => {
      prisma.user.delete.mockResolvedValue({} as any);
      const result = await service.remove('1');
      expect(result).toEqual({ message: 'User deleted successfully' });
    });
  });
});
