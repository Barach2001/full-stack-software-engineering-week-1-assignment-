import { IsIn, IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { CommunityType } from '../community.interface';

export class CreateCommunityDto {
  @IsString() @IsNotEmpty() @MaxLength(100)
  name: string;

  @IsString() @IsNotEmpty() @MaxLength(1000)
  description: string;

  @IsString() @IsIn(['public', 'private', 'hybrid'])
  type: CommunityType;
}
