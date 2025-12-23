import { Media } from './media';
import { Comment } from './comment';

export type Post = {
  id: number;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  publishedAt: Date;
  userName: string;
  medias: Media[];
  comments?: Comment[];
};
