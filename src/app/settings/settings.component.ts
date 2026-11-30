import { Component, OnInit, NgZone, ChangeDetectorRef } from '@angular/core';
import { Application } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Libro } from '../domain/libro.model';
import { PerfilService } from '../domain/perfil.service';
import { RouterExtensions } from '@nativescript/angular';
@Component({standalone:false, selector:'Settings', templateUrl:'./settings.component.html'})
export class SettingsComponent implements OnInit {
nombre = '';
 constructor(private perfil: PerfilService, private router: RouterExtensions) {}
 ngOnInit(): void { this.cargar(); }
 cargar(): void { this.nombre = this.perfil.obtener(); }
 editar(): void { this.router.navigate(['/perfil']); }

onDrawerButtonTap(): void { (Application.getRootView() as RadSideDrawer).showDrawer(); }
}
