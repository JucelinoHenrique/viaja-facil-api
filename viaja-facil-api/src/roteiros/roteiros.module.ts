import { Module } from '@nestjs/common';
import { RoteirosService } from './roteiros.service';
import { RoteirosController } from './roteiros.controller';

@Module({
  providers: [RoteirosService],
  controllers: [RoteirosController]
})
export class RoteirosModule {}
