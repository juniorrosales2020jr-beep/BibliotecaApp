import { Injectable } from '@angular/core';
import { Http } from '@nativescript/core';

import { Libro } from './libro.model';
import { API_CONFIG } from '../config/api.config';

@Injectable({
    providedIn: 'root'
})
export class LibrosService {

    private readonly apiUrl: string = API_CONFIG.baseUrl;

    constructor() {}

    // Obtener todos los libros
    obtenerLibros(): Promise<Libro[]> {

        return this.buscarLibros('');

    }

    // Buscar libros mediante querystring
    async buscarLibros(texto: string): Promise<Libro[]> {

        const consulta = encodeURIComponent(texto.trim());

        const url = `${this.apiUrl}/libros?q=${consulta}`;

        console.log('GET:', url);

        const respuesta = await Http.request({
            url: url,
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'ngrok-skip-browser-warning': 'true'
            }
        });

        if (respuesta.statusCode !== 200) {

            throw new Error(
                `Error HTTP: ${respuesta.statusCode}`
            );

        }

        const libros = respuesta.content.toJSON() as Libro[];

        if (!Array.isArray(libros)) {

            throw new Error(
                'La respuesta de la API no es válida'
            );

        }

        console.log('Libros encontrados:', libros.length);

        return libros;

    }

    // Obtener un libro por su ID
    async obtenerLibroPorId(id: number): Promise<Libro> {

        const url = `${this.apiUrl}/libros/${id}`;

        const respuesta = await Http.request({
            url: url,
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'ngrok-skip-browser-warning': 'true'
            }
        });

        if (respuesta.statusCode !== 200) {

            throw new Error(
                `Error HTTP: ${respuesta.statusCode}`
            );

        }

        return respuesta.content.toJSON() as Libro;

    }

}