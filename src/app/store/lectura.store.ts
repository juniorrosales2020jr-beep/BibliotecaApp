import { createAction, createReducer, on, props, createFeatureSelector } from '@ngrx/store';
import { Libro } from '../domain/libro.model';
export const leerAhora = createAction('[Favoritos] Leer ahora', props<{libro: Libro}>());
export const quitarLectura = createAction('[Inicio] Quitar lectura', props<{id: number}>());
export const lecturaReducer = createReducer([] as Libro[],
  on(leerAhora, (estado, {libro}) => estado.some(x => x.id === libro.id) ? estado : [...estado, libro]),
  on(quitarLectura, (estado, {id}) => estado.filter(x => x.id !== id)));
export const seleccionarLecturas = createFeatureSelector<Libro[]>('lecturas');
