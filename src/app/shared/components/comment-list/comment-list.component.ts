import { Component, Input } from '@angular/core';
import { Comment } from '../../../models/comment';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-comment-list',
  imports: [TranslatePipe],
  templateUrl: './comment-list.component.html',
  styleUrl: './comment-list.component.scss',
})
export class CommentListComponent {
  @Input()
  comments!: Comment[];
}
