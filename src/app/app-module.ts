import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { PostCreateComponent } from './post/posts-create/post-create.component';
import { HeaderComponent } from './header/header.component';
import { PostListComponent } from './post/posts-list/post-list.component';



@NgModule({
  declarations: [
    App
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    PostCreateComponent,
    HeaderComponent,
    PostListComponent
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule {}