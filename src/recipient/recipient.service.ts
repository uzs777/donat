import { Injectable } from '@nestjs/common';
import { CreateRecipientDto } from './dto/create-recipient.dto';
import { UpdateRecipientDto } from './dto/update-recipient.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Recipient } from './models/recipient.moels';
import { timingSafeEqual } from 'crypto';

@Injectable()
export class RecipientService {
  constructor(@InjectModel(Recipient) private readonly recipientModel: typeof Recipient) { }


  async create(createRecipientDto: CreateRecipientDto) {
    const newRecipient = await this.recipientModel.create(createRecipientDto);
    return newRecipient
  }


  findAll() {
    return this.recipientModel.findAll();
  }

  findOne(id: number) {
    return this.recipientModel.findByPk(id)

  }

  async update(id: number, updateRecipientDto: UpdateRecipientDto) {
    const updat = await this.recipientModel.findByPk(id);
    if (!updat) {
      throw new Error("Recipient not found")
    }
    await updat.update(updateRecipientDto);
    return updat;
  }

  async remove(id: number) {
    const remov = await this.recipientModel.findByPk(id);
    if (!remov) {
      throw new Error("Recipient not found")
    }
    await remov.destroy();
    return { message: `Recipient with id ${id} removed successfully` }
  }
}
