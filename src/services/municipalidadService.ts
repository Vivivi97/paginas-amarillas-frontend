import api from './api';
import { Municipalidad } from '@/types';

export const municipalidadService = {
  async getAll(): Promise<Municipalidad[]> {
    const response = await api.get('/Municipalidad');
    return response.data;
  },

  async getById(id: number): Promise<Municipalidad> {
    const response = await api.get(`/Municipalidad/${id}`);
    return response.data;
  },
};
