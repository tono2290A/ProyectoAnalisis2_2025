import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Usuario } from './usuarios.component';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  private usuarios: Usuario[] = [];
  private idCounter = 1;

  constructor() {}

  getUsuarios(): Observable<Usuario[]> {
    return of(this.usuarios);
  }

  addUsuario(usuario: Usuario): Observable<Usuario> {
    usuario.id = this.idCounter++;
    this.usuarios.push(usuario);
    return of(usuario);
  }

  updateUsuario(id: number, usuario: Usuario): Observable<Usuario> {
    const index = this.usuarios.findIndex(u => u.id === id);
    if (index !== -1) this.usuarios[index] = usuario;
    return of(usuario);
  }

  deleteUsuario(id: number): Observable<void> {
    this.usuarios = this.usuarios.filter(u => u.id !== id);
    return of();
  }
}
