import { Component } from "@angular/core";
import { FormsModule } from '@angular/forms';
import {MatInputModule} from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';

@Component({
    selector: 'app-posts-create',
   standalone: true,
   imports: [FormsModule, MatInputModule, MatCardModule, MatButtonModule],
    templateUrl: './post-create.component.html',
    styleUrl: './post-create.component.css'
})


export class PostCreateComponent{
     entervalue ='';
    newpost = 'no content';
  onAddPost(){
   this.newpost = this.entervalue;
  }
}