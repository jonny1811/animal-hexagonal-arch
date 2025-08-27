import { Column, Model, Table } from 'sequelize-typescript';

export type AnimalAttributes = {
  name: string;
};

@Table
export class AnimalModel extends Model<AnimalAttributes> {
  @Column
  name: string;
}
