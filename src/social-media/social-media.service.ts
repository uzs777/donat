import { Injectable } from '@nestjs/common';
import { CreateSocialMediaDto } from './dto/create-social-media.dto';
import { UpdateSocialMediaDto } from './dto/update-social-media.dto';
import { InjectModel } from '@nestjs/sequelize';
import { SocialMedia } from './models/social-media.moles';

@Injectable()
export class SocialMediaService {
  constructor(@InjectModel(SocialMedia) private readonly socialMediaModel: typeof SocialMedia) { }


  async create(createSocialMediaDto: CreateSocialMediaDto) {
    const newSocialMedia = await this.socialMediaModel.create(createSocialMediaDto)
    return newSocialMedia
  }

  findAll() {
    return this.socialMediaModel.findAll();
  }

  findOne(id: number) {
    return this.socialMediaModel.findByPk(id);
  }

  async update(id: number, updateSocialMediaDto: UpdateSocialMediaDto) {
    const updat = await this.socialMediaModel.findByPk(id)
    if (!updat) {
      throw new Error("Recipient not found")
    }
    await updat.update(updateSocialMediaDto)
    return updat;
  }

  async remove(id: number) {
    const remove = await this.socialMediaModel.findByPk(id)
    if (!remove) {
      throw new Error("Recipient not found")
    }
    await remove.destroy();
    return { message: `Recipient with id ${id} removed successfully` }
  }
}
