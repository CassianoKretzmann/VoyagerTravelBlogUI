import { Observable } from 'rxjs';
import { Comment } from '../models/comment';

export interface IComment {
  addComment(postId: string, content: string): Observable<Comment>;
  getCommentById(commentId: string): Observable<Comment>;
  getCommentsByPostId(postId: string): Observable<Comment[]>;
  removeCommentById(commentId: string): Observable<void>;
  removeCommentsByPostId(postId: string): Observable<void>;
  updateComment(commentId: string, content: string): Observable<Comment>;
}
