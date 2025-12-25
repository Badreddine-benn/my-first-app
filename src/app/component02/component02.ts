import { Component } from '@angular/core';
import { Personne } from '../classes/personne';

@Component({
  selector: 'app-component02',
  imports: [],
  templateUrl: './component02.html',
  styleUrl: './component02.css',
})
export class Component02 {

  
  personne: Personne= new Personne('Pol', 'Johnny', 34);

}
