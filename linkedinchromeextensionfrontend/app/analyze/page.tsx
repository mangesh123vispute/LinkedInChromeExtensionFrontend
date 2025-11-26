'use client';

import { useState } from 'react';
import { analyzeProfile, saveProfile, ProfileData, AnalysisResponse } from '@/lib/api';

export default function AnalyzePage() {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [profileData, setProfileData] = useState<ProfileData>({
    name: '',
    headline: '',
    location: '',
    about: '',
    experience: '',
    education: '',
    skills: '',
    connectionsCount: '',
    linkedin_url: '',
    posts: [],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSaveSuccess(false);

    try {
      const result = await analyzeProfile(profileData);
      setAnalysis(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!analysis) return;

    setSaving(true);
    setError(null);
    setSaveSuccess(false);

    try {
      await saveProfile({
        profile_data: profileData,
        analysis_data: analysis,
      });
      setSaveSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">LinkedIn Profile Analyzer</h1>

        {!analysis ? (
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name *
                </label>
                <input
                  type="text"
                  required
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Headline
                </label>
                <input
                  type="text"
                  value={profileData.headline}
                  onChange={(e) => setProfileData({ ...profileData, headline: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={profileData.location}
                  onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  LinkedIn URL
                </label>
                <input
                  type="url"
                  value={profileData.linkedin_url}
                  onChange={(e) => setProfileData({ ...profileData, linkedin_url: e.target.value })}
                  placeholder="https://linkedin.com/in/username"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  About Section
                </label>
                <textarea
                  value={profileData.about}
                  onChange={(e) => setProfileData({ ...profileData, about: e.target.value })}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Experience
                </label>
                <textarea
                  value={profileData.experience}
                  onChange={(e) => setProfileData({ ...profileData, experience: e.target.value })}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Education
                </label>
                <textarea
                  value={profileData.education}
                  onChange={(e) => setProfileData({ ...profileData, education: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Skills
                </label>
                <input
                  type="text"
                  value={profileData.skills}
                  onChange={(e) => setProfileData({ ...profileData, skills: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Comma-separated skills"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Connections Count
                </label>
                <input
                  type="text"
                  value={profileData.connectionsCount}
                  onChange={(e) => setProfileData({ ...profileData, connectionsCount: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {loading ? 'Analyzing...' : 'Analyze Profile'}
              </button>
            </div>
          </form>
        ) : (
          <AnalysisDisplay 
            analysis={analysis} 
            onReset={() => {
              setAnalysis(null);
              setSaveSuccess(false);
              setError(null);
            }}
            onSave={handleSave}
            saving={saving}
            saveSuccess={saveSuccess}
            error={error}
          />
        )}
      </div>
    </div>
  );
}

function AnalysisDisplay({ 
  analysis, 
  onReset, 
  onSave, 
  saving, 
  saveSuccess, 
  error 
}: { 
  analysis: AnalysisResponse; 
  onReset: () => void;
  onSave: () => void;
  saving: boolean;
  saveSuccess: boolean;
  error: string | null;
}) {
  return (
    <div className="space-y-6">
      {saveSuccess && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
          ✅ Profile saved successfully!
        </div>
      )}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}
      
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-6 text-center">
        <h2 className="text-2xl font-bold mb-2">{analysis.primaryType}</h2>
        <p className="text-blue-100 mb-2">{analysis.description}</p>
        <p className="text-sm">Confidence: {analysis.confidence}%</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <button
          onClick={onSave}
          disabled={saving || saveSuccess}
          className="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
        >
          {saving ? 'Saving...' : saveSuccess ? '✓ Saved' : '💾 Save Profile to Database'}
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4">📊 DISC Personality</h3>
        <div className="space-y-3">
          <DiscBar label="Dominance" value={analysis.dominance} />
          <DiscBar label="Influence" value={analysis.influence} />
          <DiscBar label="Steadiness" value={analysis.steadiness} />
          <DiscBar label="Compliance" value={analysis.compliance} />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4">💡 Key Insights</h3>
        <ul className="list-disc list-inside space-y-2">
          {analysis.keyInsights.map((insight, i) => (
            <li key={i} className="text-gray-700">{insight}</li>
          ))}
        </ul>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4">⚠️ Pain Points</h3>
        <ul className="list-disc list-inside space-y-2">
          {analysis.painPoints.map((point, i) => (
            <li key={i} className="text-gray-700">{point}</li>
          ))}
        </ul>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4">🗣️ Communication Style</h3>
        <p className="text-gray-700">{analysis.communicationStyle}</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4">🎯 Sales Approach</h3>
        <p className="text-gray-700">{analysis.salesApproach}</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4">💬 Ideal Pitch</h3>
        <p className="text-gray-700">{analysis.idealPitch}</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4">✅ DO:</h3>
        <ul className="list-disc list-inside space-y-2 mb-6">
          {analysis.communicationDos.map((doItem, i) => (
            <li key={i} className="text-gray-700">{doItem}</li>
          ))}
        </ul>
        <h3 className="text-xl font-semibold mb-4">❌ AVOID:</h3>
        <ul className="list-disc list-inside space-y-2">
          {analysis.communicationDonts.map((dont, i) => (
            <li key={i} className="text-gray-700">{dont}</li>
          ))}
        </ul>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-semibold mb-4">🎬 Best Approach</h3>
        <p className="text-gray-700">{analysis.bestApproach}</p>
      </div>

      <button
        onClick={onReset}
        className="w-full bg-gray-600 text-white py-2 px-4 rounded-md hover:bg-gray-700"
      >
        Analyze Another Profile
      </button>
    </div>
  );
}

function DiscBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-sm font-medium">{value}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-5">
        <div
          className="bg-blue-600 h-5 rounded-full transition-all duration-1000"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

