import { Component, Input } from '@angular/core';
import { Post } from '../../../models/post';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-post-list',
  imports: [RouterLink, DatePipe, TranslateModule],
  templateUrl: './post-list.component.html',
  styleUrl: './post-list.component.scss',
})
export class PostListComponent {
  @Input({ required: true }) posts: Post[] = [];
}
