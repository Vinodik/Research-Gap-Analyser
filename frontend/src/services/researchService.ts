import { apiClient } from './api';
import { GapCluster, ResearchGapItem } from '../types';

export const researchService = {
  async getDashboardStats() {
    const res = await apiClient.get('/research/dashboard-stats');
    return res.data;
  },

  async getAllGaps(projectId?: string): Promise<ResearchGapItem[]> {
    const res = await apiClient.get('/research/gaps', { params: { project_id: projectId } });
    return res.data;
  },

  async getClusters(): Promise<GapCluster[]> {
    const res = await apiClient.get('/research/clusters');
    return res.data;
  },

  async comparePapers(paperIds: string[]) {
    const res = await apiClient.post('/research/compare', { paper_ids: paperIds });
    return res.data;
  },

  async generateV2Ideas(domain: string = 'AI Research') {
    const res = await apiClient.post('/research/generate-v2', null, { params: { domain } });
    return res.data;
  }
};
