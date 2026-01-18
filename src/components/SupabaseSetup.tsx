import { useState } from 'react';
import { Copy, Check, ExternalLink, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { toast } from 'sonner@2.0.3';

export function SupabaseSetup({ onBack }: { onBack?: () => void }) {
  const [copied, setCopied] = useState(false);

  const sqlCode = `-- Create the key-value store table
CREATE TABLE IF NOT EXISTS kv_store_1b0cff78 (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE kv_store_1b0cff78 ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (for prototyping)
CREATE POLICY "Allow all operations" ON kv_store_1b0cff78
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_kv_store_key ON kv_store_1b0cff78(key);`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(sqlCode);
      setCopied(true);
      toast.success('SQL copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Failed to copy. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header with Back Button */}
        <div className="mb-8 flex items-center gap-4">
          {onBack && (
            <button
              onClick={onBack}
              className="w-12 h-12 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
          )}
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              🛠️ Supabase Database Setup
            </h1>
            <p className="text-white/60">
              Follow these steps to create the required database table
            </p>
          </div>
        </div>

        {/* Error Box */}
        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6 mb-6">
          <h3 className="text-red-400 font-semibold mb-2">❌ Current Error:</h3>
          <code className="text-red-300 text-sm">
            Could not find the table 'public.kv_store_1b0cff78' in the schema cache
          </code>
        </div>

        {/* Instructions */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 mb-6">
          <h2 className="text-xl font-bold text-white mb-4">📋 Instructions</h2>
          
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400 font-bold">
                1
              </div>
              <div>
                <p className="text-white font-semibold">Open Supabase SQL Editor</p>
                <p className="text-white/60 text-sm">
                  Go to <span className="text-cyan-400">supabase.com</span> → Your Project → SQL Editor
                </p>
                <a 
                  href="https://supabase.com/dashboard/project/_/sql" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-2 text-cyan-400 hover:text-cyan-300 text-sm"
                >
                  Open SQL Editor <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400 font-bold">
                2
              </div>
              <div className="flex-1">
                <p className="text-white font-semibold mb-2">Copy the SQL code below</p>
                <Button
                  onClick={handleCopy}
                  className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white font-semibold py-6 rounded-xl flex items-center justify-center gap-2"
                >
                  {copied ? (
                    <>
                      <Check className="w-5 h-5" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-5 h-5" />
                      Click to Copy SQL Code
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400 font-bold">
                3
              </div>
              <div>
                <p className="text-white font-semibold">Paste and Run</p>
                <p className="text-white/60 text-sm">
                  Paste the SQL code into the editor and click the <span className="text-green-400 font-semibold">RUN</span> button
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400 font-bold">
                4
              </div>
              <div>
                <p className="text-white font-semibold">Test Connection</p>
                <p className="text-white/60 text-sm">
                  Come back here and go to Settings → Developer → Test Supabase Connection
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SQL Code Preview */}
        <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">SQL Code (Click button above to copy)</h3>
          </div>
          <pre className="text-green-400 text-sm overflow-x-auto whitespace-pre-wrap font-mono leading-relaxed">
            {sqlCode}
          </pre>
        </div>

        {/* Help */}
        <div className="mt-6 bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6">
          <h3 className="text-blue-400 font-semibold mb-2">💡 What This Does:</h3>
          <ul className="text-white/60 text-sm space-y-1 list-disc list-inside">
            <li>Creates a table to store your app data (users, matches, messages, etc.)</li>
            <li>Enables Row Level Security for data protection</li>
            <li>Sets up policies for prototyping (allows all operations)</li>
            <li>Adds performance indexes</li>
          </ul>
        </div>
      </div>
    </div>
  );
}