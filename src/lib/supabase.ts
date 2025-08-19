// Supabase client will be configured when backend is set up
// For now, we'll focus on the frontend components

// Database types
export interface Profile {
  id: string;
  username?: string;
  full_name?: string;
  role: 'user' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface SurveySession {
  id: string;
  session_id: string;
  user_id: string;
  started_at: string;
  last_saved_at: string;
  completed_at?: string;
  is_completed: boolean;
  progress_percentage: number;
}

export interface SurveyResponse {
  id: string;
  session_id: string;
  question_id: number;
  selected_option: string;
  additional_text?: string;
  created_at: string;
  updated_at: string;
}

export interface AuditLog {
  id: string;
  user_id?: string;
  action: string;
  details?: any;
  ip_address?: string;
  user_agent?: string;
  created_at: string;
}