import { Component ,EventEmitter,Output} from '@angular/core';

import { MatInputModule } from '@angular/material/input';
import { FormsModule, NgForm } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';

import { MatButtonModule } from '@angular/material/button';
import { Post } from '../post.model';
import { title } from 'process';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-posts-create',
  templateUrl: './post-create.component.html',
  styleUrls: ['./post-create.component.css'],

  
  standalone: true,
  imports: [
    MatInputModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatButtonModule,
    CommonModule
  ]
})
export class PostCreateComponent {

  enterContent = '';
  enterTitle= '';
  @Output() postCreated = new EventEmitter<Post>();

  onAddPost(form:NgForm) {
      if (form.invalid){
       return;
      }
    const post: Post = 
    {title: form.value.title, 
      content: form.value.content};
    this.postCreated.emit(post);
  }
  
}

