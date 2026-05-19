import api from './api';
import { Evento, CreateEvento, UpdateEvento, EventoSearch } from '@/types';

export const eventoService = {
  async getAll(): Promise<Evento[]> {
    const response = await api.get('/Evento');
    return response.data;
  },

  async getById(id: number): Promise<Evento> {
    const response = await api.get(`/Evento/${id}`);
    return response.data;
  },

  async getDestacados(): Promise<Evento[]> {
    const response = await api.get('/Evento/destacados');
    return response.data;
  },

  async getByMunicipalidad(municipalidadId: number): Promise<Evento[]> {
    const response = await api.get(`/Evento/Municipalidad/${municipalidadId}`);
    return response.data;
  },

  async search(searchData: EventoSearch): Promise<Evento[]> {
    const response = await api.post('/Evento/buscar', searchData);
    return response.data;
  },

  async create(evento: CreateEvento): Promise<Evento> {
    const response = await api.post('/Evento', evento);
    return response.data;
  },

  async update(id: number, evento: UpdateEvento): Promise<Evento> {
    const response = await api.put(`/Evento/${id}`, evento);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/Evento/${id}`);
  },
};
