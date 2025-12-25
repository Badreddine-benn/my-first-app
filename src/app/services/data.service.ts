import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  // Tableau de scores centralisé
  private scores: number[] = [8, 12, 15, 18, 0, 9, 14,16,20,7,11];

  // Renvoie une copie du tableau pour éviter les mutations externes
  getScores(): number[] {
    return this.scores.slice();
  }

}
