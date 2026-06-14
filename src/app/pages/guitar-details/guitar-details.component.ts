import { Component, OnInit } from '@angular/core';
import { GuitarService } from 'src/app/services/guitar.service';
import { ActivatedRoute } from '@angular/router';
import { Guitar } from 'src/app/models/guitar.model';

@Component({
  selector: 'app-guitar-details',
  templateUrl: './guitar-details.component.html',
  styleUrls: ['./guitar-details.component.css']
})
export class GuitarDetailsComponent implements OnInit {

  guitar?:Guitar;

  constructor(private route: ActivatedRoute, 
    private guitarService: GuitarService) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const guitars = this.guitarService.getGuitar();
    this.guitar = guitars.find(g => g.id === id);
  }

}
