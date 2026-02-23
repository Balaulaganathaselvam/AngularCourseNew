import { Component,Input } from "@angular/core";
import {MatExpansionModule} from '@angular/material/expansion';
import { CommonModule } from '@angular/common';
import { MatFormField } from "@angular/material/input";
import {Post} from '../post.model';
@Component({
  selector: "app-posts-list",
  templateUrl: "./post-list.component.html",
  styleUrls: ["./post-list.component.css"],
  standalone: true,
  imports: [MatExpansionModule, CommonModule]
})
export class PostListComponent {
    // posts = [
    //     {title: 'First Post', content: 'This is the first post\'s content'},
    //     {title: 'Second Post', content: 'This is the second post\'s content'},
    //     {title: 'Third Post', content: 'This is the third post\'s content'},
    // ]
   @Input() posts: any[] = [];
    
}