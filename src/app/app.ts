import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Component01 } from './component01/component01';
import { Component02 } from './component02/component02';
import { Component03 } from './component03/component03';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Component01, Component02, Component03],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  
}
