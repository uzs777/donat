import { Module } from '@nestjs/common';
import { CardService } from './card.service';
import { CardController } from './card.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Recipient } from 'src/recipient/models/recipient.moels';
import { Card } from './models/card.models';

@Module({
  imports: [SequelizeModule.forFeature([Recipient, Card])],
  controllers: [CardController],
  providers: [CardService],
})
export class CardModule { }
