import { Component, OnInit, NgZone, ChangeDetectorRef } from '@angular/core';
import { Application } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Libro } from '../domain/libro.model';
import { LibrosService } from '../domain/libros.service';
import { FavoritosService } from '../domain/favoritos.service';
@Component({standalone:false, selector:'Browse', templateUrl:'./browse.component.html'})
export class BrowseComponent implements OnInit {
libros: Libro[] = []; consulta = ''; cargando = false; mensaje = '';
 constructor(private api: LibrosService, private favoritos: FavoritosService, private zone: NgZone, private cd: ChangeDetectorRef) {}
 ngOnInit(): void { this.buscar(); }
 async buscar(): Promise<void> {
   if(this.cargando) return;
   this.cargando = true; this.mensaje = '';
   try { const libros = await this.api.buscarLibros(this.consulta); this.zone.run(() => {this.libros = libros; this.mensaje = libros.length === 1 ? '1 libro encontrado' : libros.length + ' libros encontrados';}); }
   catch(e) { this.zone.run(() => {this.libros = []; this.mensaje = 'Error de conexión. Verifica BookAPI y Ngrok.';}); console.error(e); }
   finally { this.zone.run(() => {this.cargando = false; this.cd.detectChanges();}); }
 }
 guardar(libro: Libro): void { try {this.favoritos.guardar(libro); this.mensaje = 'Favorito guardado: ' + libro.titulo;} catch(e) {this.mensaje = String(e);} }

onDrawerButtonTap(): void { (Application.getRootView() as RadSideDrawer).showDrawer(); }
}
