import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export interface Usuario {
  id: number;
  primerNombre: string;
  segundoNombre?: string;
  primerApellido: string;
  segundoApellido?: string;
  nombreUsuario: string;
  email: string;
  password: string;
  rol: string;
  estado: boolean;
}

@Component({
  selector: 'app-usuarios',
  standalone: true,
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCheckboxModule
  ]
})
export class UsuariosComponent implements OnInit {
  usuarios: Usuario[] = [];
  mostrarModal = false;
  mostrarDetalle = false;
  usuarioEditando: Usuario | null = null;
  usuarioDetalle: Usuario | null = null;
  mostrarPassword = true;

  // Formulario
  primerNombre = '';
  segundoNombre = '';
  primerApellido = '';
  segundoApellido = '';
  nombreUsuario = '';
  email = '';
  password = '';
  confirmPassword = '';
  rol = 'Admin';
  estado = true;
  filtro = '';
  roles = ['Admin', 'Empleado', 'Contador'];
  idContador = 1;

  ngOnInit(): void {
    const datos = localStorage.getItem('usuarios');
    if (datos) {
      this.usuarios = JSON.parse(datos);
      const maxId = Math.max(...this.usuarios.map(u => u.id));
      this.idContador = maxId + 1;
    } else {
      // Si no hay datos, crea uno de ejemplo
      this.usuarios = [
        {
          id: this.idContador++,
          primerNombre: 'Ana',
          segundoNombre: 'María',
          primerApellido: 'González',
          segundoApellido: 'López',
          nombreUsuario: 'ana.g',
          email: 'ana.mg@gmail.com',
          password: '1558',
          rol: 'Admin',
          estado: true
        }
      ];
      this.guardarEnLocalStorage();
    }
  }

  abrirModal(usuario?: Usuario) {
    this.limpiarFormulario();
    this.mostrarModal = true;
    if (usuario) {
      this.usuarioEditando = usuario;
      this.primerNombre = usuario.primerNombre;
      this.segundoNombre = usuario.segundoNombre || '';
      this.primerApellido = usuario.primerApellido;
      this.segundoApellido = usuario.segundoApellido || '';
      this.nombreUsuario = usuario.nombreUsuario;
      this.email = usuario.email;
      this.password = usuario.password;
      this.confirmPassword = usuario.password;
      this.rol = usuario.rol;
      this.estado = usuario.estado;
    }
  }

  cerrarModal() {
    this.mostrarModal = false;
    this.usuarioEditando = null;
  }

  abrirDetalle(usuario: Usuario) {
    this.usuarioDetalle = usuario;
    this.mostrarDetalle = true;
  }

  cerrarDetalle() {
    this.mostrarDetalle = false;
    this.usuarioDetalle = null;
  }

  guardarUsuario() {
    if (this.password !== this.confirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }

    const nuevo: Usuario = {
      id: this.usuarioEditando ? this.usuarioEditando.id : this.idContador++,
      primerNombre: this.primerNombre,
      segundoNombre: this.segundoNombre,
      primerApellido: this.primerApellido,
      segundoApellido: this.segundoApellido,
      nombreUsuario: this.nombreUsuario,
      email: this.email,
      password: this.password,
      rol: this.rol,
      estado: this.estado
    };

    if (this.usuarioEditando) {
      const index = this.usuarios.findIndex(u => u.id === this.usuarioEditando?.id);
      this.usuarios[index] = nuevo;
    } else {
      this.usuarios.push(nuevo);
    }

    this.guardarEnLocalStorage();
    this.cerrarModal();
    this.limpiarFormulario();
  }

  eliminarUsuario(usuario: Usuario) {
    if (confirm(`¿Eliminar a ${usuario.nombreUsuario}?`)) {
      this.usuarios = this.usuarios.filter(u => u.id !== usuario.id);
      this.guardarEnLocalStorage();
    }
  }

  getUsuariosActivos(): Usuario[] {
    return this.usuarios.filter(u => u.estado);
  }

  getUsuariosInactivos(): Usuario[] {
    return this.usuarios.filter(u => !u.estado);
  }

  generarReportePDF(tipo: 'activos' | 'inactivos') {
    const doc = new jsPDF();
    const data = tipo === 'activos' ? this.getUsuariosActivos() : this.getUsuariosInactivos();

    if (data.length === 0) {
      alert(`No hay usuarios ${tipo}`);
      return;
    }

    const rows = data.map((u, i) => [
      i + 1,
      `${u.primerNombre} ${u.segundoNombre || ''} ${u.primerApellido} ${u.segundoApellido || ''}`,
      u.nombreUsuario,
      u.email,
      u.rol,
      u.estado ? 'Activo' : 'Inactivo'
    ]);

    autoTable(doc, {
      head: [['#', 'Nombre completo', 'Usuario', 'Correo', 'Rol', 'Estado']],
      body: rows
    });

    doc.save(`Usuarios_${tipo}.pdf`);
  }

  filtrarUsuarios(): Usuario[] {
    const t = this.filtro.toLowerCase();
    return this.usuarios.filter(u =>
      u.nombreUsuario.toLowerCase().includes(t) ||
      u.email.toLowerCase().includes(t) ||
      u.rol.toLowerCase().includes(t)
    );
  }

  limpiarFormulario() {
    this.usuarioEditando = null;
    this.primerNombre = '';
    this.segundoNombre = '';
    this.primerApellido = '';
    this.segundoApellido = '';
    this.nombreUsuario = '';
    this.email = '';
    this.password = '';
    this.confirmPassword = '';
    this.rol = 'Admin';
    this.estado = true;
  }

  guardarEnLocalStorage() {
    localStorage.setItem('usuarios', JSON.stringify(this.usuarios));
  }
}
