import { apiClient } from './api';
import { ResearchPaper, UploadedFile } from '../types';

export const paperService = {
  async searchPapers(query: string, limit: number = 10, yearStart?: number, yearEnd?: number) {
    const res = await apiClient.post('/papers/search', { query, limit, year_start: yearStart, year_end: yearEnd });
    return res.data;
  },

  async getUserPapers(projectId?: string): Promise<ResearchPaper[]> {
    const res = await apiClient.get('/papers', { params: { project_id: projectId } });
    return res.data;
  },

  async getPaperDetail(id: string): Promise<ResearchPaper> {
    const res = await apiClient.get(`/papers/${id}`);
    return res.data;
  },

  async uploadFile(file: File, projectId?: string): Promise<UploadedFile> {
    const formData = new FormData();
    formData.append('file', file);
    if (projectId) {
      formData.append('project_id', projectId);
    }
    const res = await apiClient.post('/files/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return res.data;
  },

  async getUserFiles(): Promise<UploadedFile[]> {
    const res = await apiClient.get('/files');
    return res.data;
  },

  async deleteFile(id: string) {
    const res = await apiClient.delete(`/files/${id}`);
    return res.data;
  }
};
