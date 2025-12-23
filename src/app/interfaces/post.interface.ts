import { Observable } from 'rxjs';
import { Post } from '../models/post';

export interface IPostService {
  getAllPosts(): Observable<Post[]>;
  getPostById(id: string): Observable<Post>;
  updatePost(post: Post): Observable<Post>;
  addPost(post: Post): Observable<Post>;
  removePostById(id: string): Observable<Post>;
}
