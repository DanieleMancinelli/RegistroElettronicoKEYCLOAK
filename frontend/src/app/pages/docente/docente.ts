import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { VotiService, Voto } from '../../services/voti';

@Component({
  selector: 'app-docente',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './docente.html'
})
export class Docente implements OnInit {
  private votiService = inject(VotiService);
  
  voti = signal<Voto[]>([]);
  newStudente = signal('');
  newMateria = signal('');
  newVoto = signal<number | null>(null);
  error = signal('');
  message = signal('');

  ngOnInit(): void {
    this.caricaVoti();
  }

  caricaVoti(): void {
    this.votiService.getVoti().subscribe({
      next: (res) => this.voti.set(res.voti),
      error: () => this.error.set('Errore nel caricamento dei voti')
    });
  }

  addVoto(): void {
    const studente = this.newStudente().trim();
    const materia = this.newMateria().trim();
    const voto = this.newVoto();

    if (!studente || !materia || voto === null) {
      this.error.set('Compila tutti i campi');
      return;
    }

    this.votiService.addVoto(studente, materia, voto).subscribe({
      next: (res) => {
        this.message.set('Voto aggiunto!');
        this.error.set('');
        this.newStudente.set('');
        this.newMateria.set('');
        this.newVoto.set(null);
        this.caricaVoti(); // Ricarica la lista
      },
      error: () => this.error.set("Errore durante l'inserimento")
    });
  }
}
