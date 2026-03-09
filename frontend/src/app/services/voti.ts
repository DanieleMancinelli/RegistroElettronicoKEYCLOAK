import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import Keycloak from 'keycloak-js';
import { Observable } from 'rxjs';

export interface Voto {
  id: number;
  docente: string;
  studente: string;
  materia: string;
  voto: number;
}

@Injectable({
  providedIn: 'root',
})
export class VotiService {
  private http = inject(HttpClient);
  private keycloak = inject(Keycloak);
  
  // SOSTITUISCI CON L'URL DELLA TUA PORTA 5000 (FLASK) SU CODESPACES
  private baseUrl = 'https://refactored-zebra-r475w47xrqrjc5q6r-5000.app.github.dev'; 

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      Authorization: `Bearer ${this.keycloak.token}`,
    });
  }

  getVoti(): Observable<{ voti: Voto[] }> {
    return this.http.get<{ voti: Voto[] }>(`${this.baseUrl}/voti`, {
      headers: this.getHeaders(),
    });
  }

  addVoto(studente: string, materia: string, voto: number): Observable<any> {
    return this.http.post<any>(
      `${this.baseUrl}/voti`,
      { studente, materia, voto },
      { headers: this.getHeaders() }
    );
  }
}
