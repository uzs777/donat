import { Module } from '@nestjs/common';
import { RecipentSocialService } from './recipent-social.service';
import { RecipentSocialController } from './recipent-social.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Recipient } from 'src/recipient/models/recipient.moels';
import { SocialMedia } from 'src/social-media/models/social-media.moles';
import { RecipentSocial } from './models/recipent-social.models';

@Module({
  imports:[SequelizeModule.forFeature([Recipient,SocialMedia,RecipentSocial])],
  controllers: [RecipentSocialController],
  providers: [RecipentSocialService],
})
export class RecipentSocialModule {}
