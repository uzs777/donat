import { Column, DataType, Model, Table } from "sequelize-typescript";

interface ISocial_MediaAttr {
    social_media: string;
    iconic_url: string;
}


@Table({ tableName: "socialMedia" })
export class SocialMedia extends Model<SocialMedia, ISocial_MediaAttr> {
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
    declare social_media: string;

    @Column({
        type: DataType.STRING(50),
        allowNull: false,
    })
    declare iconic_url: string;

}
