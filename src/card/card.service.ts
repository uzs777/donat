import { Injectable } from '@nestjs/common';
import { CreateCardDto } from './dto/create-card.dto';
import { UpdateCardDto } from './dto/update-card.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Card } from './models/card.models';

@Injectable()
export class CardService {
  constructor(@InjectModel(Card) private cardModel: typeof Card) { }

  async create(createCardDto: CreateCardDto) {
    return this.cardModel.create(createCardDto);
  }

  findAll() {
    return this.cardModel.findAll({ include: { all: true } });
  }

  findOne(id: number) {
    return this.cardModel.findByPk(id);
  }

  async update(id: number, updateCardDto: UpdateCardDto) {
    const newCard = await this.cardModel.findByPk(id);
    if (!newCard) {
      throw new Error("Card not found")

    }
    await newCard.update(updateCardDto);
    return newCard;
  }

  async remove(id: number) {
    const revome = await this.cardModel.findByPk(id)
    if (!revome) {
      throw new Error("Card not found")
    }
    await revome.destroy();
    return { message: `Card with id ${id} removed successfully` }
  }
}
