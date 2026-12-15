export type CommunityType = 'public' | 'private' | 'hybrid';

export interface Community {
  id: string;
  name: string;
  description: string;
  type: CommunityType;
  createdAt: Date;
}
