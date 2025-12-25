// Component03 : affichage d'une liste de scores avec un libellé selon la valeur
// - Ce composant est déclaré `standalone` pour pouvoir être importé directement
// - `CommonModule` est importé afin d'utiliser des directives de template
//   comme `*ngFor` dans le fichier HTML associé
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../services/data.service';

@Component({

  // sélecteur utilisé dans `app.html` : <app-component03></app-component03>
  selector: 'app-component03',
  // on importe CommonModule pour disposer des directives structurelles
  imports: [CommonModule],
  // template et styles liés
  templateUrl: './component03.html',
  styleUrl: './component03.css',
})
export class Component03 {
  // `scores` : initialisé depuis le service `DataService`
  scores: number[] = [];

  constructor(private dataService: DataService) {
    this.scores = this.dataService.getScores();
  }
}

