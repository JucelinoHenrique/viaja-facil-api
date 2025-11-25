import { Module } from '@nestjs/common';
import { RoteirosModule } from './roteiros/roteiros.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [RoteirosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
