import api from './api';
import { AdminStats, Municipalidad, UpdateMunicipalidad, User, UpdateUsuario, Evento, Cupon } from '@/types';

export const adminService = {
  // Stats
  async getStats(): Promise<AdminStats> {
    const response = await api.get('/admin/stats');
    return response.data;
  },

  // Eventos
  async getEventos(): Promise<Evento[]> {
    const response = await api.get('/admin/eventos');
    return response.data;
  },

  async getEvento(id: number): Promise<Evento> {
    const response = await api.get(`/admin/eventos/${id}`);
    return response.data;
  },

  async updateEvento(id: number, data: Partial<Evento>): Promise<Evento> {
    const response = await api.put(`/admin/eventos/${id}`, data);
    return response.data;
  },

  async deleteEvento(id: number): Promise<void> {
    const response = await api.delete(`/admin/eventos/${id}`);
    return response.data;
  },

  async createEvento(data: Partial<Evento>): Promise<Evento> {
    const response = await api.post('/admin/eventos', data);
    return response.data;
  },

  // Cupones
  async getCupones(): Promise<Cupon[]> {
    const response = await api.get('/admin/cupones');
    return response.data;
  },

  async getCupon(id: number): Promise<Cupon> {
    const response = await api.get(`/admin/cupones/${id}`);
    return response.data;
  },

  async updateCupon(id: number, data: Partial<Cupon>): Promise<Cupon> {
    const response = await api.put(`/admin/cupones/${id}`, data);
    return response.data;
  },

  async deleteCupon(id: number): Promise<void> {
    const response = await api.delete(`/admin/cupones/${id}`);
    return response.data;
  },

  async createCupon(data: Partial<Cupon>): Promise<Cupon> {
    const response = await api.post('/admin/cupones', data);
    return response.data;
  },

  // Municipalidades
  async getMunicipalidades(): Promise<Municipalidad[]> {
    const response = await api.get('/admin/municipalidades');
    return response.data;
  },

  async getMunicipalidad(id: number): Promise<Municipalidad> {
    const response = await api.get(`/admin/municipalidades/${id}`);
    return response.data;
  },

  async updateMunicipalidad(id: number, data: UpdateMunicipalidad): Promise<Municipalidad> {
    const response = await api.put(`/admin/municipalidades/${id}`, data);
    return response.data;
  },

  async deleteMunicipalidad(id: number): Promise<void> {
    const response = await api.delete(`/admin/municipalidades/${id}`);
    return response.data;
  },

  async createMunicipalidad(data: Partial<Municipalidad>): Promise<Municipalidad> {
    const response = await api.post('/admin/municipalidades', data);
    return response.data;
  },

  // Usuarios
  async getUsuarios(): Promise<User[]> {
    const response = await api.get('/admin/usuarios');
    return response.data;
  },

  async getUsuario(id: number): Promise<User> {
    const response = await api.get(`/admin/usuarios/${id}`);
    return response.data;
  },

  async updateUsuario(id: number, data: UpdateUsuario): Promise<User> {
    const response = await api.put(`/admin/usuarios/${id}`, data);
    return response.data;
  },

  async deleteUsuario(id: number): Promise<void> {
    const response = await api.delete(`/admin/usuarios/${id}`);
    return response.data;
  },

  async createUsuario(data: Partial<User>): Promise<User> {
    const response = await api.post('/admin/usuarios', data);
    return response.data;
  },

  // Redenciones (si las necesitas)
  async getRedenciones(): Promise<any[]> {
    const response = await api.get('/admin/redenciones');
    return response.data;
  },

  async getRedencion(id: number): Promise<any> {
    const response = await api.get(`/admin/redenciones/${id}`);
    return response.data;
  },
};