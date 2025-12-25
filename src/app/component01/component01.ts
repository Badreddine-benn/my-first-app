import { Component } from '@angular/core';
import { Personne } from '../classes/personne';
@Component({
  selector: 'app-component01',
  templateUrl: './component01.html',
  styleUrls: ['./component01.css'],
})
export class Component01 {

  personne: Personne= new Personne('Doe', 'John', 30);

  getPersonneInfo(): string {
    return this.personne.show();
  }

  onEdit(): void {
    console.log('Edit clicked for', this.personne);
  }



}
 