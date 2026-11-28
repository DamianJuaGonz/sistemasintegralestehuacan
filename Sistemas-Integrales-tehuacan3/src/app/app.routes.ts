import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
//import { Routes, RouterModule } from '@angular/router';
import { AgregarMascota } from './agregar-mascota/agregar-mascota';
import { ListarMascotasComponent } from './listar-mascotas/listar-mascotas';
import { EditarMascotaComponent } from './editar-mascota/editar-mascota';
import { AcercaDe } from './acerca-de/acerca-de';


export const routes: Routes = [  
{ path: "acerca-de", component: AcercaDe },
  { path: "mascotas", component: ListarMascotasComponent },
  { path: "mascotas/agregar", component: AgregarMascota },
  { path: "mascotas/editar/:id", component: EditarMascotaComponent },
  { path: "", redirectTo: "/mascotas", pathMatch: "full" },// Cuando es la raíz
  { path: "**", redirectTo: "/mascotas" }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

