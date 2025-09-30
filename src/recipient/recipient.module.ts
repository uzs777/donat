import { Module } from '@nestjs/common';
import { RecipientService } from './recipient.service';
import { RecipientController } from './recipient.controller';
import { Recipient } from './models/recipient.moels';
import { SequelizeModule } from '@nestjs/sequelize';
import { Card } from 'src/card/models/card.models';

@Module({
  imports: [SequelizeModule.forFeature([Recipient,Card])],
  controllers: [RecipientController],
  providers: [RecipientService],
})
export class RecipientModule { }
