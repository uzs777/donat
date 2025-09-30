import { BelongsTo, Column, DataType, HasMany, Model, Table } from "sequelize-typescript";
import { Card } from "src/card/models/card.models";

interface IRecipientAttr {
    name: string;
    full_name: string;
    email: string;
    password: string;
    token: string;
    addres: string;
}

@Table({ tableName: "recipient" })
export class Recipient extends Model<Recipient, IRecipientAttr> {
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
    declare name: string;

    @Column({
        type: DataType.STRING(50),
        allowNull: false,
    })
    declare full_name: string;


    @Column({
        type: DataType.STRING(50),
        allowNull: false,
        unique: true
    })
    declare email: string;

    @Column({
        type: DataType.STRING(100),
    })
    declare password: string;

    @Column({
        type: DataType.STRING,
    })
    declare token: string;

    @Column({
        type: DataType.STRING(50),
        allowNull: false,
    })
    declare addres: string;

    @HasMany(() => Card)
    cards: Card[];
}
