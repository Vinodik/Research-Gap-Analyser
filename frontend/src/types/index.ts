export type LanguageCode = 'en' | 'kn' | 'hi' | 'te' | 'ta' | 'ml';

export interface User {
  id: string;
  full_name: string;
  email: string;
  is_active: boolean;
  is_admin: boolean;
  created_at: string;
}

export interface UserProfile {
  id: string;
  user_id: string;
  institution?: string;
  academic_role?: string;
  primary_domain?: string;
  bio?: string;
  avatar_url?: string;
}

export interface UserPreference {
  language: LanguageCode;
  theme: 'dark' | 'light' | 'system';
  response_style: 'concise' | 'balanced' | 'detailed' | 'academic';
  voice_enabled: boolean;
  auto_read: boolean;
}

export interface ResearchProject {
  id: string;
  title: string;
  domain?: string;
  description?: string;
  status: 'active' | 'archived' | 'completed';
  created_at: string;
}

export interface Message {
  id: string;
  conversation_id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  language: LanguageCode;
  attachments_json?: string;
  feedback?: 'like' | 'dislike';
  created_at: string;
}

export interface Conversation {
  id: string;
  title: string;
  language: LanguageCode;
  project_id?: string;
  created_at: string;
  updated_at: string;
  messages?: Message[];
}

export interface UploadedFile {
  id: string;
  filename: string;
  original_filename: string;
  file_type: string;
  file_size_bytes: number;
  status: 'uploaded' | 'processing' | 'processed' | 'error';
  created_at: string;
}

export interface PaperAnalysisData {
  problem_statement?: string;
  objectives?: string;
  methodology?: string;
  algorithm_models?: string;
  dataset_info?: string;
  results_summary?: string;
  limitations?: string[];
  future_work?: string[];
  strengths?: string[];
}

export interface ResearchPaper {
  id: string;
  title: string;
  authors?: string;
  publication_year?: number;
  publisher_or_journal?: string;
  doi?: string;
  url?: string;
  domain?: string;
  abstract?: string;
  source_type: string;
  analysis?: PaperAnalysisData;
  created_at: string;
}

export interface ResearchGapItem {
  id: string;
  title: string;
  gap_type: string;
  description: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  impact?: string;
  paper_title?: string;
  created_at?: string;
}

export interface GapCluster {
  id: string;
  title: string;
  domain?: string;
  description?: string;
  frequency_count: number;
  severity: string;
  gaps?: ResearchGapItem[];
}

export interface GeneratedReport {
  id: string;
  report_title: string;
  report_type: string;
  content_markdown: string;
  pdf_file_path?: string;
  created_at: string;
}
