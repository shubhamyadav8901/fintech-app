import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  NotFoundException,
} from '@nestjs/common';
import { CreditCardService } from './credit-card.service';
import { CreateCreditCardDto } from './dto/create-credit-card.dto';
import { UpdateCreditCardDto } from './dto/update-credit-card.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreditCard } from './entities/credit-card.entity';

@ApiTags('credit-card')
@Controller('credit-card')
export class CreditCardController {
  constructor(private readonly creditCardService: CreditCardService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new credit card' })
  @ApiResponse({
    status: 201,
    description: 'The credit card has been successfully created.',
    type: CreditCard,
  })
  create(@Body() createCreditCardDto: CreateCreditCardDto) {
    return this.creditCardService.create(createCreditCardDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all credit cards' })
  @ApiResponse({
    status: 200,
    description: 'Return all credit cards.',
    type: [CreditCard],
  })
  findAll() {
    return this.creditCardService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a credit card by ID' })
  @ApiResponse({
    status: 200,
    description: 'Return a single credit card.',
    type: CreditCard,
  })
  async findOne(@Param('id') id: string) {
    const creditCard = await this.creditCardService.findOne(id);
    if (!creditCard) {
      throw new NotFoundException(`Credit card with ID ${id} not found`);
    }
    return creditCard;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a credit card' })
  @ApiResponse({
    status: 200,
    description: 'The credit card has been successfully updated.',
    type: CreditCard,
  })
  update(
    @Param('id') id: string,
    @Body() updateCreditCardDto: UpdateCreditCardDto,
  ) {
    return this.creditCardService.update(id, updateCreditCardDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a credit card' })
  @ApiResponse({
    status: 200,
    description: 'The credit card has been successfully deleted.',
  })
  remove(@Param('id') id: string) {
    return this.creditCardService.remove(id);
  }
}
