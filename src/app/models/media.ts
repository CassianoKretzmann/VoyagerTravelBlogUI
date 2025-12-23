import { Post } from './post';

export type Media = {
  Id: number;
  PostId: string;
  Url: string;
  CreatedAt: Date;
  Post: Post;
};
