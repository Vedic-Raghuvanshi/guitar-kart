import { Component, OnInit } from '@angular/core';
import { Guitar } from 'src/app/models/guitar.model';
import { GuitarService } from 'src/app/services/guitar.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  constructor(private guitarService: GuitarService ) {}

  guitars: Guitar[] = [];
  cart: Guitar[] = [];
  searchText: string = '';

  ngOnInit(): void {
    this.guitars = this.guitarService.getGuitar();
  }

  handleAddToCart(guitar: Guitar): void {
    this.cart.push(guitar);
    console.log('Cart:', this.cart);
  }

}
