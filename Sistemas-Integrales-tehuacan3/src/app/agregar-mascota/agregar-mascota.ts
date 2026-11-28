import { Component, OnInit } from '@angular/core';
import { Mascotas } from "../mascotas"
import { Mascota } from '../mascota';

  

import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

//import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatSidenavModule,MatSidenav } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-agregar-mascota',
imports: [RouterOutlet,MatSidenavModule,MatSidenav,MatListModule,MatExpansionModule,MatIconModule,MatToolbarModule,
  MatFormFieldModule,FormsModule],
 
  templateUrl: './agregar-mascota.html',
  styleUrl: './agregar-mascota.css',
})
export class AgregarMascota  implements OnInit {

  constructor(private mascotasService: Mascotas,
    private snackBar: MatSnackBar,
    private router: Router,
  ) { }

  ngOnInit() {
  }
  mascotaModel = new Mascota("", "", undefined)

  onSubmit() {
    this.mascotasService.addMascota(this.mascotaModel).subscribe(() => {
      this.snackBar.open('Mascota guardada', undefined, {
        duration: 1500,
      });
      this.router.navigate(['/mascotas']);
    })
  }

}

