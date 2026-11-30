import { Injectable } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';
@Injectable({providedIn:'root'})
export class PerfilService {
  obtener(): string { return ApplicationSettings.getString('nombreUsuario', 'Lector'); }
  guardar(nombre: string): void { ApplicationSettings.setString('nombreUsuario', nombre.trim()); }
}
