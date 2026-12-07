import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  SetMetadata,
  ParseIntPipe,
  ValidationPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AnimalsService } from './animals.service.js';
import { CreateAnimalDto } from './dto/create-animal.dto.js';
import { UpdateAnimalDto } from './dto/update-animal.dto.js';
import { UpdateStatusDto } from './dto/update-status.dto.js';
import { CreateAnimalImageDto } from './dto/create-animal-image.dto.js';
import { AuthGuard } from '../modules/auth/auth.guard.js';
import { RolesGuard } from '../modules/auth/roles.guard.js';

@ApiTags('Animais')
@Controller('api/animals')
export class AnimalsController {
  constructor(private readonly animalsService: AnimalsService) {}

  // ---------------------------------------------------------------
  // ROTAS ESTÁTICAS PRIMEIRO (antes de qualquer rota com ':id')
  // ---------------------------------------------------------------

  @Get()
  @ApiOperation({ summary: 'Listar animais cadastrados' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  @ApiQuery({ name: 'especieId', required: false, example: 1 })
  @ApiQuery({ name: 'status', required: false, example: 'DISPONIVEL' })
  findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('especieId') especieId?: string,
    @Query('status') status?: string,
  ) {
    return this.animalsService.findAll(
      Number(page) || 1,
      Number(limit) || 10,
      especieId ? Number(especieId) : undefined,
      status,
    );
  }

  @Get('impacto')
  @ApiOperation({ summary: 'Métricas de impacto exibidas na seção Sobre' })
  obterMetricasImpacto() {
    return this.animalsService.obterMetricasImpacto();
  }

  @Get('abrigo/:abrigoId')
  @ApiOperation({ summary: 'Obter detalhes de todos os animais em um abrigo' })
  findByShelter(@Param('abrigoId', ParseIntPipe) abrigoId: number) {
    return this.animalsService.findByShelter(abrigoId);
  }

  // ---------------------------------------------------------------
  // ROTAS DINÂMICAS (':id') POR ÚLTIMO
  // ---------------------------------------------------------------

  @Get(':id')
  @ApiOperation({ summary: 'Obter detalhes de um animal por ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.animalsService.findOne(id);
  }

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @SetMetadata('roles', ['ADMIN'])
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Cadastrar novo animal' })
  create(@Body(ValidationPipe) data: CreateAnimalDto) {
    return this.animalsService.create(data);
  }

  @Patch(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @SetMetadata('roles', ['ADMIN'])
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Editar informações do animal' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateAnimalDto,
  ) {
    return this.animalsService.update(id, data);
  }

  @Patch(':id/status')
  @UseGuards(AuthGuard, RolesGuard)
  @SetMetadata('roles', ['ADMIN'])
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Alterar status do animal' })
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateStatusDto,
  ) {
    return this.animalsService.updateStatus(id, data.status);
  }

  @Delete(':id')
  @UseGuards(AuthGuard, RolesGuard)
  @SetMetadata('roles', ['ADMIN'])
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remover cadastro do animal' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.animalsService.remove(id);
  }

  @Post(':id/images')
  @UseGuards(AuthGuard, RolesGuard)
  @SetMetadata('roles', ['ADMIN', 'VOLUNTARIO'])
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Adicionar URL de imagem ao animal' })
  addImage(
    @Param('id', ParseIntPipe) id: number,
    @Body() createAnimalImageDto: CreateAnimalImageDto,
  ) {
    return this.animalsService.addImage(id, createAnimalImageDto);
  }
}