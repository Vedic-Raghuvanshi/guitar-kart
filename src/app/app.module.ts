import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './pages/home/home.component';
import { GuitarCardComponent } from './components/guitar-card/guitar-card.component';
import { BrandBadgePipe } from './pipes/brand-badge.pipe';
import { FormsModule } from '@angular/forms';
import { GuitarFilterPipe } from './pipes/guitar-filter.pipe';
import { GuitarDetailsComponent } from './pages/guitar-details/guitar-details.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    GuitarCardComponent,
    BrandBadgePipe,
    GuitarFilterPipe,
    GuitarDetailsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
