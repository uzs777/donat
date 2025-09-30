import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RecipentSocialService } from './recipent-social.service';
import { CreateRecipentSocialDto } from './dto/create-recipent-social.dto';
import { UpdateRecipentSocialDto } from './dto/update-recipent-social.dto';

@Controller('recipent-social')
export class RecipentSocialController {
  constructor(private readonly recipentSocialService: RecipentSocialService) {}

  @Post()
  create(@Body() createRecipentSocialDto: CreateRecipentSocialDto) {
    return this.recipentSocialService.create(createRecipentSocialDto);
  }

  @Get()
  findAll() {
    return this.recipentSocialService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.recipentSocialService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRecipentSocialDto: UpdateRecipentSocialDto) {
    return this.recipentSocialService.update(+id, updateRecipentSocialDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.recipentSocialService.remove(+id);
  }
}
