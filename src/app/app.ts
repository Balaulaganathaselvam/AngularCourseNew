import { Component, signal } from '@angular/core';
import { Post } from './post/post.model';
@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  storePosts: any[] = [];

  onPostAdded(post:any) {
    this.storePosts.push(post);
  }

}
