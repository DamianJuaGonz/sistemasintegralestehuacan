//import { Component } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Mascotas } from "../mascotas"
import { Mascota } from '../mascota';
import { MatSnackBar } from '@angular/material/snack-bar';


import { RouterOutlet } from '@angular/router';
import { MatSidenavModule,MatSidenav } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-editar-mascota',
  imports: [RouterOutlet,MatSidenavModule,MatSidenav,MatListModule,MatExpansionModule,MatIconModule,MatToolbarModule,
MatFormFieldModule,FormsModule],
  templateUrl: './editar-mascota.html',
  styleUrl: './editar-mascota.css',
})
export class EditarMascotaComponent implements OnInit {

  public mascota: Mascota = new Mascota("", "", 0);

  constructor(private route: ActivatedRoute,
    private router: Router, private mascotasService: Mascotas,
    private snackBar: MatSnackBar) { }
ngOnInit() {
  let idMascota = this.route.snapshot.paramMap.get("id");

  if (idMascota !== null) {
    this.mascotasService.getMascota(idMascota).subscribe(
      (mascota: Mascota) => this.mascota = mascota
    );
  }
}

  volver() {
    this.router.navigate(['/mascotas']);
  }

  onSubmit() {
    this.mascotasService.updateMascota(this.mascota).subscribe(() => {
      this.snackBar.open('Mascota actualizada', undefined, {
        duration: 1500,
      });
      this.volver();
    });
  }

}
