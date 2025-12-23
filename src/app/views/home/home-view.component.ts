import { Component, OnInit } from '@angular/core';
import { take } from 'rxjs';
import { CommonModule } from '@angular/common';
import { PostListComponent } from '../../shared/components/post-list/post-list.component';
import { Post } from '../../models/post';
import { PostService } from '../../services/post.service';
import { LoadingComponent } from '../../shared/components/loading/loading.component';
import { ErrorInfoComponent } from '../../shared/components/error-info/error-info.component';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-home-view',
  imports: [
    CommonModule,
    PostListComponent,
    LoadingComponent,
    ErrorInfoComponent,
    ErrorInfoComponent,
    TranslatePipe,
  ],
  templateUrl: './home-view.component.html',
  styleUrl: './home-view.component.scss',
})
export class HomeViewComponent implements OnInit {
  isLoading = true;
  hasError = false;
  posts: Post[] = [];

  constructor(private postService: PostService) {}

  ngOnInit() {
    this.getPosts();
  }

  getPosts() {
    this.postService
      .getAllPosts()
      .pipe(take(1))
      .subscribe({
        next: (posts) => {
          this.posts = posts;
          this.isLoading = false;
        },
        error: () => {
          this.hasError = true;
          this.isLoading = false;
        },
      });
  }
}
