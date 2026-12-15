import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Community } from './community.interface';
import { CreateCommunityDto } from './dto/create-community.dto';

@Injectable()
export class CommunitiesService {
  // Week 1 storage: replaced by MongoDB in the next iteration.
  private readonly communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search?.trim()) return [...this.communities];
    const term = search.trim().toLowerCase();
    return this.communities.filter((community) => community.name.toLowerCase().includes(term));
  }

  findOne(id: string): Community {
    const community = this.communities.find((item) => item.id === id);
    if (!community) throw new NotFoundException(`Community with id "${id}" not found`);
    return community;
  }

  create(dto: CreateCommunityDto): Community {
    const community: Community = {
      id: randomUUID(),
      name: dto.name.trim(),
      description: dto.description.trim(),
      type: dto.type,
      createdAt: new Date(),
    };
    this.communities.push(community);
    return community;
  }
}
