import { Component, OnInit, NgZone, ChangeDetectorRef } from '@angular/core';
import { Application } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Libro } from '../domain/libro.model';
import { PerfilService } from '../domain/perfil.service';
import { RouterExtensions } from '@nativescript/angular';
@Component({standalone:false, selector:'Perfil', templateUrl:'./perfil.component.html'})
export class PerfilComponent implements OnInit {
nombre = ''; mensaje = '';
 constructor(private perfil: PerfilService, private router: RouterExtensions) {}
 ngOnInit(): void { this.nombre = this.perfil.obtener(); }
 guardar(): void { if(!this.nombre.trim()) {this.mensaje = 'Escribe un nombre válido'; return;} this.perfil.guardar(this.nombre); this.router.navigate(['/settings'], {clearHistory:true}); }
 cancelar(): void { this.router.back(); }

onDrawerButtonTap(): void { (Application.getRootView() as RadSideDrawer).showDrawer(); }
}
