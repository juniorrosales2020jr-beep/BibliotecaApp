import { Injectable } from '@angular/core';
import { Application, isAndroid } from '@nativescript/core';
import { Libro } from './libro.model';
@Injectable({providedIn:'root'})
export class FavoritosService {
  private db: android.database.sqlite.SQLiteDatabase;
  private conexion() {
    if (!isAndroid) throw new Error('SQLite disponible en Android en esta versión');
    if (!this.db) {
      this.db = Application.android.context.openOrCreateDatabase('biblioteca.db', 0, null);
      this.db.execSQL('CREATE TABLE IF NOT EXISTS favoritos (id INTEGER PRIMARY KEY, datos TEXT NOT NULL)');
    }
    return this.db;
  }
  listar(): Libro[] {
    const cursor = this.conexion().rawQuery('SELECT datos FROM favoritos ORDER BY id', null);
    const libros: Libro[] = [];
    try { while(cursor.moveToNext()) libros.push(JSON.parse(cursor.getString(0))); }
    finally { cursor.close(); }
    return libros;
  }
  guardar(libro: Libro): void {
    const valores = new android.content.ContentValues();
    valores.put('id', java.lang.Integer.valueOf(libro.id));
    valores.put('datos', JSON.stringify(libro));
    this.conexion().insertWithOnConflict('favoritos', null, valores, android.database.sqlite.SQLiteDatabase.CONFLICT_REPLACE);
  }
  eliminar(id: number): void {
    const args = Array.create(java.lang.String, 1);
    args[0] = String(id);
    this.conexion().delete('favoritos', 'id = ?', args);
  }
}
