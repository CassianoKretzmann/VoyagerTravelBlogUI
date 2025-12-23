import { Component, Input } from '@angular/core';
import { Observable } from 'rxjs';
import { Post } from '../../models/post';
import { CommonModule } from '@angular/common';
import { PostItemComponent } from '../../shared/components/post-item/post-item.component';
import { CommentListComponent } from '../../shared/components/comment-list/comment-list.component';
import { PostService } from '../../services/post.service';
import { CommentService } from '../../services/comment.service';
import { Comment } from '../../models/comment';
import { LoadingComponent } from '../../shared/components/loading/loading.component';
import { ErrorInfoComponent } from '../../shared/components/error-info/error-info.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-post-view',
  imports: [
    CommonModule,
    PostItemComponent,
    CommentListComponent,
    LoadingComponent,
    ErrorInfoComponent,
    TranslatePipe,
  ],
  templateUrl: './post-view.component.html',
  styleUrl: './post-view.component.scss',
})
export class PostViewComponent {
  post: Post | null = null;
  comments$: Observable<Comment[]> = new Observable<Comment[]>();
  isLoading = true;
  hasError = false;

  constructor(
    private postService: PostService,
    private commentService: CommentService,
  ) {}

  @Input()
  set id(postId: string) {
    this.postService.getPostById(postId).subscribe({
      next: (post) => {
        this.post = post;
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        this.hasError = true;
      },
    });
    this.comments$ = this.commentService.getCommentsByPostId(postId);
  }
}
