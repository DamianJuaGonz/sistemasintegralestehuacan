import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatSidenavModule,MatSidenav } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
 

/*
imports: [
 
  RouterLink,
  RouterLinkActive,
 
 
  MatButtonModule,
   
  MatDividerModule
]*/


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,MatSidenavModule,MatSidenav,MatListModule,MatExpansionModule,MatIconModule,MatToolbarModule ,
  RouterLink,
  RouterLinkActive,
 
 
  MatButtonModule,
   
  MatDividerModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Sistemas-Integrales-tehuacan3');
}

