import { Module } from '@nestjs/common';
import { RecipientModule } from './recipient/recipient.module';
import { CardModule } from './card/card.module';
import { SocialMediaModule } from './social-media/social-media.module';
import { RecipentSocialModule } from './recipent-social/recipent-social.module';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: ".env", isGlobal: true }),
    SequelizeModule.forRoot({
      dialect: "postgres",
      host: process.env.PG_HOST,
      port: Number(process.env.PG_PORT),
      username: process.env.PG_USER,
      password: process.env.PG_PASSWORD,
      database: process.env.PG_DATABASE,
      autoLoadModels: true,
      logging: true,
      sync: { alter: true }
    }),
    RecipientModule,
    CardModule,
    SocialMediaModule,
    RecipentSocialModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
