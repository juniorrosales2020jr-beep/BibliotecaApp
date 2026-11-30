import { Component, OnInit, NgZone, ChangeDetectorRef } from '@angular/core';
import { Application } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Libro } from '../domain/libro.model';
import { FavoritosService } from '../domain/favoritos.service';
import { Store } from '@ngrx/store';
import { leerAhora } from '../store/lectura.store';
@Component({standalone:false, selector:'Featured', templateUrl:'./featured.component.html'})
export class FeaturedComponent implements OnInit {
libros: Libro[] = []; mensaje = '';
 constructor(private favoritos: FavoritosService, private store: Store) {}
 ngOnInit(): void { this.cargar(); }
 cargar(): void { try {this.libros = this.favoritos.listar(); this.mensaje = this.libros.length === 1 ? '1 favorito' : this.libros.length + ' favoritos';} catch(e) {this.mensaje = String(e);} }
 eliminar(libro: Libro): void { try {this.favoritos.eliminar(libro.id); this.cargar();} catch(e) {this.mensaje = String(e);} }
 leer(libro: Libro): void { this.store.dispatch(leerAhora({libro})); this.mensaje = 'Añadido a Inicio: ' + libro.titulo; }

onDrawerButtonTap(): void { (Application.getRootView() as RadSideDrawer).showDrawer(); }
}
