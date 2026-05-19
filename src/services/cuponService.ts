import api from './api';
import { Cupon, CreateCupon, UpdateCupon, CuponSearch, DescargarCuponResponse } from '@/types';

export const cuponService = {
  async getAll(): Promise<Cupon[]> {
    const response = await api.get('/cupon');
    return response.data;
  },

  async getById(id: number): Promise<Cupon> {
    const response = await api.get(`/cupon/${id}`);
    return response.data;
  },

  async getByMunicipalidad(municipalidadId: number): Promise<Cupon[]> {
    const response = await api.get(`/cupon/municipalidad/${municipalidadId}`);
    return response.data;
  },

  async search(searchData: CuponSearch): Promise<Cupon[]> {
    const response = await api.post('/cupon/buscar', searchData);
    return response.data;
  },

  async download(id: number): Promise<DescargarCuponResponse> {
    const response = await api.post(`/cupon/${id}/descargar`);
    return response.data;
  },

  async getUserCoupons(): Promise<Cupon[]> {
    const response = await api.get('/cupon/mis-cupones');
    return response.data;
  },

  async create(cupon: CreateCupon): Promise<Cupon> {
    const response = await api.post('/cupon', cupon);
    return response.data;
  },

  async update(id: number, cupon: UpdateCupon): Promise<Cupon> {
    const response = await api.put(`/cupon/${id}`, cupon);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/cupon/${id}`);
  },
};
