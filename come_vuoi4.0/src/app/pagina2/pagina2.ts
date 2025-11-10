import { Component, OnInit } from '@angular/core';
import { NasaService } from '../services/nasa-service';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-pagina2',
  standalone: true,
  imports: [JsonPipe],
  templateUrl:'./pagina2.html',
  styleUrls: ['./pagina2.css'], // <- plurale
})
export class Pagina2 implements OnInit {
  data: any = null; // inizializza

  constructor(private nasa: NasaService) {}

  ngOnInit() {
    this.nasa.getApod().subscribe((risposta: any) => {
      console.log('Risposta NASA:', risposta);
      // se vuoi solo il primo elemento:
      this.data = risposta && risposta.length ? risposta[0] : null;
      console.log('Data settata:', this.data);
    });
  }
}
