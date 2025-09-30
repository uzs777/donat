import { BelongsTo, Column, DataType, ForeignKey, Model, Table } from "sequelize-typescript";
import { Recipient } from "src/recipient/models/recipient.moels";
import { SocialMedia } from "src/social-media/models/social-media.moles";

interface IRecipent_SocialAttr {
    social_url: string;
}

@Table({ tableName: "recipentSocial" })
export class RecipentSocial extends Model<RecipentSocial, IRecipent_SocialAttr> {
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
    declare social_url: string;

    @ForeignKey(() => Recipient)
    @Column({
        type: DataType.INTEGER,
        allowNull: false
    })
    recipientId: number;

    @BelongsTo(() => Recipient)
    recipient: Recipient;

    @ForeignKey(() => SocialMedia)
    @Column({
        type: DataType.INTEGER,
        allowNull: false,
    })
    socialId: number;
}
