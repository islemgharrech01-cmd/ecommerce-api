import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'Islem' })
  name: string;

  @ApiProperty({ example: 'islem@exemple.com' })
  email: string;
}