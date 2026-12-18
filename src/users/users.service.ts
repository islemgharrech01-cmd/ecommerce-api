import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

async create(createUserDto: CreateUserDto) {
  try {
    return await this.userModel.create(createUserDto);
  } catch (error) {
    if ((error as { code?: number }).code === 11000) {
      throw new ConflictException('Cet email existe déjà');
    }
    throw error;
  }
}

  async findOne(id: string) {
    const user = await this.userModel.findById(id).exec();
    if (!user) {
      throw new NotFoundException(`Utilisateur ${id} introuvable`);
    }
    return user;
  }
}