import { Observable } from 'rxjs';
import { Post } from '../models/post';
import { HttpClient } from '@angular/common/http';
import { IPostService } from '../interfaces/post.interface';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class PostService implements IPostService {
  constructor(private http: HttpClient) {}

  getAllPosts(): Observable<Post[]> {
    return this.http.get<Post[]>('posts');
  }

  getPostById(id: string): Observable<Post> {
    return this.http.get<Post>(`posts/${id}`);
  }

  updatePost(post: Post): Observable<Post> {
    return this.http.put<Post>(`posts/${post.id}`, post);
  }

  addPost(post: Post): Observable<Post> {
    return this.http.post<Post>('posts', post);
  }

  removePostById(id: string): Observable<Post> {
    return this.http.delete<Post>(`posts/${id}`);
  }
}
