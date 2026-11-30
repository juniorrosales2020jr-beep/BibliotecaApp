import { Component, OnInit, NgZone, ChangeDetectorRef } from '@angular/core';
import { Application } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Libro } from '../domain/libro.model';
import { Store } from '@ngrx/store';
import { seleccionarLecturas, quitarLectura } from '../store/lectura.store';
import { Observable } from 'rxjs';
@Component({standalone:false, selector:'Home', templateUrl:'./home.component.html'})
export class HomeComponent implements OnInit {
lecturas$: Observable<Libro[]>;
 constructor(private store: Store) { this.lecturas$ = store.select(seleccionarLecturas); }
 ngOnInit(): void {}
 quitar(libro: Libro): void { this.store.dispatch(quitarLectura({id: libro.id})); }

onDrawerButtonTap(): void { (Application.getRootView() as RadSideDrawer).showDrawer(); }
}
