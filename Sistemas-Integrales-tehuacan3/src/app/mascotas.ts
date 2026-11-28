
import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Mascota } from './mascota';
import { environment } from '../environments/environment';

import { tap, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Mascotas {

  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {
    console.log('🐾 Servicio Mascotas iniciado');
    console.log('🌐 URL del servidor:', this.baseUrl);
  }

  // Método para registrar errores
  private manejarError(error: HttpErrorResponse) {
/*
    if (error.status === 0) {
      console.error('❌ ERROR DE CONEXIÓN');
      console.error('No se pudo conectar con el servidor PHP.');
      console.error('Verifica que el servidor esté encendido y que la URL sea correcta.');
    }
    else {
      console.error('❌ ERROR HTTP:', error.status);
      console.error('Mensaje:', error.message);
      console.error('Respuesta del servidor:', error.error);
    }*/

    return throwError(() => error);
  }

  // Obtener todas las mascotas
  getMascotas() {
    console.log('📡 Consultando todas las mascotas...');

    return this.http.get<Mascota[]>(`${this.baseUrl}/getAll.php`).pipe(
      tap(respuesta => {
        console.log('✅ Mascotas obtenidas correctamente:', respuesta);
      }),
      catchError(error => this.manejarError(error))
    );
  }

  // Obtener una mascota por ID
  getMascota(id: string | number) {
    console.log('📡 Buscando mascota con ID:', id);

    return this.http.get<Mascota>(`${this.baseUrl}/get.php?idMascota=${id}`).pipe(
      tap(respuesta => {
        console.log('✅ Mascota encontrada:', respuesta);
      }),
      catchError(error => this.manejarError(error))
    );
  }

  // Agregar mascota
  addMascota(mascota: Mascota) {
    console.log('📡 Registrando nueva mascota:', mascota);

    return this.http.post(`${this.baseUrl}/post.php`, mascota).pipe(
      tap(respuesta => {
        console.log('✅ Mascota registrada correctamente:', respuesta);
      }),
      catchError(error => this.manejarError(error))
    );
  }

  // Eliminar mascota
  deleteMascota(mascota: Mascota) {
    console.log('📡 Eliminando mascota:', mascota);

    return this.http.delete(`${this.baseUrl}/delete.php?idMascota=${mascota.id}`).pipe(
      tap(respuesta => {
        console.log('✅ Mascota eliminada correctamente:', respuesta);
      }),
      catchError(error => this.manejarError(error))
    );
  }

  // Actualizar mascota
  updateMascota(mascota: Mascota) {
    console.log('📡 Actualizando mascota:', mascota);

    return this.http.put(`${this.baseUrl}/update.php`, mascota).pipe(
      tap(respuesta => {
        console.log('✅ Mascota actualizada correctamente:', respuesta);
      }),
      catchError(error => this.manejarError(error))
    );
  }
}
