import { Injectable } from '@angular/core';
import { Guitar } from '../models/guitar.model';

@Injectable({
  providedIn: 'root'
})
export class GuitarService {

  constructor() { }

  getGuitar(): Guitar[]{
    return [
      {
        id:1,
        name: 'Stratocaster',
        brand: 'Fender',
        price: 55000,
        imageUrl: 'https://via.placeholder.com/200'
      },
      {
        id: 2,
        name: 'Les Paul',
        brand: 'Gibson',
        price: 75000,
        imageUrl: 'https://via.placeholder.com/200'
      },
      {
        id: 3,
        name: 'RG Series',
        brand: 'Ibanez',
        price: 48000,
        imageUrl: 'https://via.placeholder.com/200'
      },
      {
        id: 4,
        name: 'Pacifica',
        brand: 'Yamaha',
        price: 42000,
        imageUrl: 'https://via.placeholder.com/200'
      },
      {
        id: 5,
        name: 'SE Custom',
        brand: 'PRS',
        price: 68000,
        imageUrl: 'https://via.placeholder.com/200'
      },
      {
        id: 6,
        name: 'SG Standard',
        brand: 'Gibson',
        price: 72000,
        imageUrl: 'https://via.placeholder.com/200'
      },
      {
        id: 7,
        name: 'Telecaster',
        brand: 'Fender',
        price: 52000,
        imageUrl: 'https://via.placeholder.com/200'
      },
      {
        id: 8,
        name: 'JS Series',
        brand: 'Jackson',
        price: 46000,
        imageUrl: 'https://via.placeholder.com/200'
      },
      {
        id: 9,
        name: 'Classic Vibe',
        brand: 'Squier',
        price: 35000,
        imageUrl: 'https://via.placeholder.com/200'
      },
      {
        id: 10,
        name: 'Explorer',
        brand: 'Gibson',
        price: 80000,
        imageUrl: 'https://via.placeholder.com/200'
      }
    ];
  }
}
