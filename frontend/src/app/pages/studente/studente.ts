import { Component, OnInit, inject, signal } from '@angular/core';
import { VotiService, Voto } from '../../services/voti';

@Component({
  selector: 'app-studente',
  standalone: true,
  templateUrl: './studente.html'
})
export class Studente implements OnInit {
  private votiService = inject(VotiService);
  
  voti = signal<Voto[]>([]);
  error = signal('');

  ngOnInit(): void {
    this.votiService.getVoti().subscribe({
      next: (res) => this.voti.set(res.voti),
      error: () => this.error.set('Errore nel caricamento dei voti')
    });
  }
}
