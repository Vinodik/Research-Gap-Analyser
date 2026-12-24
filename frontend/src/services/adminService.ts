import { apiClient } from './api';

export const adminService = {
  async getOverview() {
    const res = await apiClient.get('/admin/overview');
    return res.data;
  },

  async getAllUsers() {
    const res = await apiClient.get('/admin/users');
    return res.data;
  },

  async getAllChats() {
    const res = await apiClient.get('/admin/chats');
    return res.data;
  },

  async getAllPapers() {
    const res = await apiClient.get('/admin/papers');
    return res.data;
  },

  async getDatabaseView() {
    const res = await apiClient.get('/admin/database-view');
    return res.data;
  },

  async deleteUser(userId: string) {
    const res = await apiClient.delete(`/admin/users/${userId}`);
    return res.data;
  }
};
