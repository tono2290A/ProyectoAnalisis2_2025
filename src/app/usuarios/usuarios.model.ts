// src/app/usuarios/usuario.model.ts
export interface Usuario {
  id?: number;
  primerNombre: string;
  segundoNombre?: string;
  primerApellido: string;
  segundoApellido?: string;
  nombreUsuario: string;
  email: string;
  rol: 'ADMIN' | 'EMPLEADO' | 'CONTADOR';
  estado: 'ACTIVO' | 'NO_ACTIVO';
  password: string;
}
