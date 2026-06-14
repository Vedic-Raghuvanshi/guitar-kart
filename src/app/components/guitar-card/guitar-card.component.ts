import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Guitar } from 'src/app/models/guitar.model';

@Component({
  selector: 'app-guitar-card',
  templateUrl: './guitar-card.component.html',
  styleUrls: ['./guitar-card.component.css']
})
export class GuitarCardComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  @Input()
  guitar!: Guitar;

  @Output() addToCart = new EventEmitter<Guitar>();

  onAddToCart(): void {
    this.addToCart.emit(this.guitar);
  }

}
