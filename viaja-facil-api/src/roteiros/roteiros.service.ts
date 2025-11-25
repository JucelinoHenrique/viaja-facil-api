export interface POI {
    nome: string;
    tipo: string[]; // Ex: ["cultural", "museu"] - Mapeia para o 'estilo'
    cdf_nivel: number; // 1=Baixo, 2=Médio, 3=Alto - Mapeia para o 'cdf'
    duracao_h: number;
    rating: number;
}

export class RoteirosService {

    // Mock de dados para simular a base de dados
    private poisMock: POI[] = [
        { nome: 'MASP', tipo: ['cultural', 'arte'], cdf_nivel: 2, duracao_h: 3, rating: 4.8 },
        { nome: 'Parque Ibirapuera', tipo: ['natureza', 'esporte', 'lazer'], cdf_nivel: 1, duracao_h: 4, rating: 4.7 },
        { nome: 'Mercado Municipal', tipo: ['gastronomia', 'cultural'], cdf_nivel: 2, duracao_h: 2, rating: 4.5 },
        { nome: 'Museu do Futebol', tipo: ['esporte', 'cultural'], cdf_nivel: 3, duracao_h: 3, rating: 4.6 },
        { nome: 'Beco do Batman', tipo: ['arte', 'urbano'], cdf_nivel: 1, duracao_h: 1, rating: 4.4 },
    ];

    // Método que será chamado pelo Controller
    buscarRoteiro(local: string, estilo: string, dias: string, cdf: string) {
        const cdfNivel = this.mapearCdfParaNivel(cdf);
        const poisFiltrados = this.filtrarPois(estilo, cdfNivel);
        const roteiroFinal = this.gerarRoteiroNarrativo(poisFiltrados, parseInt(dias));

        return roteiroFinal;
    }

    // Lógica de Mapeamento (string do usuário para número do dado)
    private mapearCdfParaNivel(cdf: string): number {
        switch (cdf.toLowerCase()) {
            case 'baixo':
            case 'economico':
                return 1;
            case 'medio':
                return 2;
            case 'alto':
            case 'luxo':
                return 3;
            default:
                // Retorna 0 ou lança um erro, para o aprendizado vamos retornar 0 (todos)
                return 0;
        }
    }

    // Lógica de Filtragem (o que o usuário pediu vs. o que temos)
    private filtrarPois(estilo: string, cdfNivel: number): POI[] {
        const estiloLower = estilo.toLowerCase();

        // Filtra pelo nível de custo E pelo estilo
        return this.poisMock.filter(poi =>
            // Se cdfNivel for 0, passa em todos os custos
            (cdfNivel === 0 || poi.cdf_nivel <= cdfNivel) &&
            poi.tipo.some(type => type.toLowerCase() === estiloLower)
        );
    }

    private gerarRoteiroNarrativo(poisFiltrados: POI[], dias: number) {
        return {
            message: "Mock de GenAI: POIs filtrados e prontos para virar roteiro!",
            dias_solicitados: dias,
            pois_enviados: poisFiltrados.map(p => p.nome),
        }
    }
}