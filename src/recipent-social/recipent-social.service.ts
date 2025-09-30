import { Injectable } from '@nestjs/common';
import { CreateRecipentSocialDto } from './dto/create-recipent-social.dto';
import { UpdateRecipentSocialDto } from './dto/update-recipent-social.dto';
import { InjectModel } from '@nestjs/sequelize';
import { RecipentSocial } from './models/recipent-social.models';

@Injectable()
export class RecipentSocialService {
  constructor(
    @InjectModel(RecipentSocial)
    private readonly recipientSocialModel: typeof RecipentSocial,
  ) { }

  async create(createRecipentSocialDto: CreateRecipentSocialDto) {
    return this.recipientSocialModel.create(createRecipentSocialDto);
  }

  findAll() {
    return this.recipientSocialModel.findAll();
  }

  findOne(id: number) {
    return this.recipientSocialModel.findByPk(id);
  }

  async update(id: number, updateRecipentSocialDto: UpdateRecipentSocialDto) {
    const newUpdate = await this.recipientSocialModel.findByPk(id);
    if (!newUpdate) {
      throw new Error("not found")
    }
    await newUpdate.update
    return newUpdate
  }

  async remove(id: number) {
    const remove = await this.recipientSocialModel.findByPk(id);
    if (!remove) {
      throw new Error("not found")
    }
    await remove.destroy();
    return { message: `Card with id ${id} removed successfully` }
  }
}
