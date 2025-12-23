import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { type Comment } from '../models/comment';
import { IComment } from '../interfaces/comment.interface';

@Injectable({
  providedIn: 'root',
})
export class CommentService implements IComment {
  constructor(private http: HttpClient) {}

  addComment(postId: string, content: string): Observable<Comment> {
    return this.http.post<Comment>('comments', { postId, content });
  }

  getCommentById(commentId: string): Observable<Comment> {
    return this.http.get<Comment>(`comments/${commentId}`);
  }

  getCommentsByPostId(postId: string): Observable<Comment[]> {
    return this.http.get<Comment[]>(`comments/get-by-post/${postId}`);
  }

  removeCommentById(commentId: string): Observable<void> {
    return this.http.delete<void>(`comments/${commentId}`);
  }

  removeCommentsByPostId(postId: string): Observable<void> {
    return this.http.delete<void>(`comments/remove-by-post/${postId}`);
  }

  updateComment(commentId: string, content: string): Observable<Comment> {
    return this.http.put<Comment>(`comments/${commentId}`, {
      content,
    });
  }
}
