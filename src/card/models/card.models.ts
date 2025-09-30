import { AllowNull, BelongsTo, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import { Recipient } from "src/recipient/models/recipient.moels";

interface ICardsAttr {
    card_type: string;
    card_number: number;
    expiry_date: Date;
}

@Table({ tableName: "cards" })
export class Card extends Model<Card, ICardsAttr> {
    @Column({
        type: DataType.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    })
    declare id: number;

    @Column({
        type: DataType.STRING(50),
        allowNull: false,
    })
    declare card_type: string;

    @Column({
        type: DataType.BIGINT,
        allowNull: false,
    })
    declare card_number: number;

    @Column({
        type: DataType.DATE
    })
    declare expiry_date: Date;


    @ForeignKey(() => Recipient)
    @Column({
        type: DataType.INTEGER,
        allowNull: false
    })
    recipientId: number;

    @BelongsTo(() => Recipient)
    recipient: Recipient;
}
