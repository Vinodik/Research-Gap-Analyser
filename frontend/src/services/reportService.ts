import { apiClient } from './api';
import { GeneratedReport } from '../types';

export const reportService = {
  async getReports(): Promise<GeneratedReport[]> {
    const res = await apiClient.get('/reports');
    return res.data;
  },

  async generateReport(title: string, reportType: string, projectId?: string, paperIds?: string[]): Promise<GeneratedReport> {
    const res = await apiClient.post('/reports/generate', {
      report_title: title,
      report_type: reportType,
      project_id: projectId,
      paper_ids: paperIds
    });
    return res.data;
  },

  getDownloadPdfUrl(reportId: string): string {
    const token = localStorage.getItem('token') || '';
    return `/api/reports/${reportId}/download-pdf?token=${encodeURIComponent(token)}`;
  },

  async downloadReportPdf(report: GeneratedReport): Promise<void> {
    const token = localStorage.getItem('token') || '';
    const response = await fetch(`/api/reports/${report.id}/download-pdf?token=${encodeURIComponent(token)}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      throw new Error(`Failed to download PDF (HTTP ${response.status})`);
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const cleanTitle = report.report_title.replace(/[^a-zA-Z0-9_-]/g, '_');
    a.download = `${cleanTitle}.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  }
};
