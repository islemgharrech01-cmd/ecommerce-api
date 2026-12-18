import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ example: 'Casque audio' })
  name: string;

  @ApiProperty({ example: 'Casque bluetooth sans fil' })
  description: string;

  @ApiProperty({ example: 99.9 })
  price: number;

  @ApiProperty({ example: 25 })
  stock: number;

  @ApiProperty({ example: 'Électronique' })
  category: string;
}