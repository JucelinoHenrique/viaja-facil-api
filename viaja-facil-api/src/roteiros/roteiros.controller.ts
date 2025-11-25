import { Controller, Get, Query, HttpException, HttpStatus } from '@nestjs/common';
import { RoteirosService } from './roteiros.service';

@Controller('roteiros') // Define a base da rota como '/roteiros'
export class RoteirosController {

    // INJEÇÃO DE DEPENDÊNCIA: 
    // O NestJS injeta a instância do Service no Controller (Inversão de Controle)
    constructor(private readonly roteirosService: RoteirosService) { }

    @Get('sugerir') // Rota final será GET /roteiros/sugerir
    sugerirRoteiro(
        // DECORADORES: Capturam os parâmetros da URL (Query String)
        @Query('local') local: string,
        @Query('estilo') estilo: string,
        @Query('dias') dias: string,
        @Query('cdf') cdf: string, // Custo Diário Focado
    ) {
        // 1. Lógica de Validação Básica
        if (!local || !estilo || !dias || !cdf) {
            throw new HttpException(
                'Todos os parâmetros (local, estilo, dias, cdf) são obrigatórios.',
                HttpStatus.BAD_REQUEST
            );
        }

        // 2. Chamada ao Service (Lógica de Negócio)
        return this.roteirosService.buscarRoteiro(local, estilo, dias, cdf);
    }
}