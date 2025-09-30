import { PartialType } from '@nestjs/mapped-types';
import { CreateRecipentSocialDto } from './create-recipent-social.dto';

export class UpdateRecipentSocialDto extends PartialType(CreateRecipentSocialDto) {}
