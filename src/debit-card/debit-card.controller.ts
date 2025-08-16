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
import { DebitCardService } from './debit-card.service';
import { CreateDebitCardDto } from './dto/create-debit-card.dto';
import { UpdateDebitCardDto } from './dto/update-debit-card.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { DebitCard } from './entities/debit-card.entity';

@ApiTags('debit-card')
@Controller('debit-card')
export class DebitCardController {
  constructor(private readonly debitCardService: DebitCardService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new debit card' })
  @ApiResponse({
    status: 201,
    description: 'The debit card has been successfully created.',
    type: DebitCard,
  })
  create(@Body() createDebitCardDto: CreateDebitCardDto) {
    return this.debitCardService.create(createDebitCardDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all debit cards' })
  @ApiResponse({
    status: 200,
    description: 'Return all debit cards.',
    type: [DebitCard],
  })
  findAll() {
    return this.debitCardService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a debit card by ID' })
  @ApiResponse({
    status: 200,
    description: 'Return a single debit card.',
    type: DebitCard,
  })
  async findOne(@Param('id') id: string) {
    const debitCard = await this.debitCardService.findOne(id);
    if (!debitCard) {
      throw new NotFoundException(`Debit card with ID ${id} not found`);
    }
    return debitCard;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a debit card' })
  @ApiResponse({
    status: 200,
    description: 'The debit card has been successfully updated.',
    type: DebitCard,
  })
  update(
    @Param('id') id: string,
    @Body() updateDebitCardDto: UpdateDebitCardDto,
  ) {
    return this.debitCardService.update(id, updateDebitCardDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a debit card' })
  @ApiResponse({
    status: 200,
    description: 'The debit card has been successfully deleted.',
  })
  remove(@Param('id') id: string) {
    return this.debitCardService.remove(id);
  }
}
