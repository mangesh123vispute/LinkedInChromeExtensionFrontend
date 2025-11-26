// API service for calling backend endpoints

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface Post {
  text: string;
  time: string;
  reactions: string;
  comments: string;
}

export interface ProfileData {
  name: string;
  headline?: string;
  location?: string;
  about?: string;
  experience?: string;
  education?: string;
  skills?: string;
  connectionsCount?: string;
  linkedin_url?: string;
  posts?: Post[];
}

export interface AnalysisResponse {
  dominance: number;
  influence: number;
  steadiness: number;
  compliance: number;
  primaryType: string;
  confidence: number;
  description: string;
  keyInsights: string[];
  communicationStyle: string;
  salesApproach: string;
  painPoints: string[];
  idealPitch: string;
  communicationDos: string[];
  communicationDonts: string[];
  bestApproach: string;
}

export async function analyzeProfile(profileData: ProfileData): Promise<AnalysisResponse> {
  const response = await fetch(`${API_BASE_URL}/api/analyze-profile/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(profileData),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || error.error || 'Failed to analyze profile');
  }

  return response.json();
}

export interface SaveProfileRequest {
  profile_data: ProfileData;
  analysis_data: AnalysisResponse;
  user_id?: string;
}

export interface SaveProfileResponse {
  message: string;
  profile: {
    id: string;
    user_id: string | null;
    linkedin_url: string | null;
    name: string;
    headline: string | null;
    disc_primary: string | null;
    disc_breakdown: {
      dominance: number;
      influence: number;
      steadiness: number;
      compliance: number;
    };
    raw_data: AnalysisResponse;
    created_at: string;
  };
}

export async function saveProfile(data: SaveProfileRequest): Promise<SaveProfileResponse> {
  const response = await fetch(`${API_BASE_URL}/api/save-profile/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || error.error || 'Failed to save profile');
  }

  return response.json();
}

