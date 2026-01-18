import { useState } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { X, AlertTriangle, Ban, Flag } from 'lucide-react';
import { 
  blockUser, 
  reportUser, 
  REPORT_CATEGORIES,
  type ReportCategory 
} from '../data/blockedUsers';
import { toast } from 'sonner@2.0.3';

type BlockReportModalProps = {
  userId: string;
  userName: string;
  onClose: () => void;
  onBlock?: () => void;
};

type ModalView = 'main' | 'block' | 'report';

export function BlockReportModal({ userId, userName, onClose, onBlock }: BlockReportModalProps) {
  const [view, setView] = useState<ModalView>('main');
  const [selectedCategory, setSelectedCategory] = useState<ReportCategory>('harassment');
  const [reportDescription, setReportDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleBlock = () => {
    blockUser(userId, userName, 'Blocked by user');
    toast.success(`${userName} has been blocked`);
    if (onBlock) onBlock();
    onClose();
  };

  const handleReport = async () => {
    // Category is always selected (has default), description is optional
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    reportUser(
      userId,
      userName,
      'current-user-id', // In real app, this would be actual user ID
      selectedCategory,
      reportDescription || 'No additional details provided'
    );

    setIsSubmitting(false);
    toast.success('Report submitted. Our team will review it shortly.');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-lg backdrop-blur-xl bg-gradient-to-br from-[#0A0A0F]/95 to-[#1A1A2E]/95 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
        {/* Main Menu */}
        {view === 'main' && (
          <div>
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div>
                <h3 className="text-xl font-bold text-white">Manage User</h3>
                <p className="text-white/60 text-sm mt-1">{userName}</p>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Options */}
            <div className="p-6 space-y-3">
              <button
                onClick={() => setView('block')}
                className="w-full backdrop-blur-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 rounded-2xl p-5 text-left transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-red-500/20 border border-red-500/30 flex items-center justify-center flex-shrink-0">
                    <Ban className="w-6 h-6 text-red-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-semibold mb-1">Block User</h4>
                    <p className="text-white/60 text-sm">
                      They won't be able to find your profile or message you
                    </p>
                  </div>
                </div>
              </button>

              <button
                onClick={() => setView('report')}
                className="w-full backdrop-blur-xl bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 rounded-2xl p-5 text-left transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center flex-shrink-0">
                    <Flag className="w-6 h-6 text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-white font-semibold mb-1">Report User</h4>
                    <p className="text-white/60 text-sm">
                      Let us know if something's wrong
                    </p>
                  </div>
                </div>
              </button>
            </div>

            <div className="p-6 pt-0">
              <Button
                onClick={onClose}
                variant="outline"
                className="w-full border-white/20 text-white hover:bg-white/10 rounded-2xl py-6"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Block Confirmation */}
        {view === 'block' && (
          <div>
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h3 className="text-xl font-bold text-white">Block {userName}?</h3>
              <button
                onClick={() => setView('main')}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="backdrop-blur-xl bg-red-500/10 border border-red-500/30 rounded-2xl p-5">
                <div className="flex gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-white font-semibold mb-2">What happens when you block:</h4>
                    <ul className="text-white/70 text-sm space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-red-400">-</span>
                        <span>{userName} won't be notified that you blocked them</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-400">-</span>
                        <span>They won't appear in your constellation anymore</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-400">-</span>
                        <span>They can't message you or see your profile</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-red-400">-</span>
                        <span>You can unblock them anytime from Settings</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setView('main')}
                  variant="outline"
                  className="flex-1 border-white/20 text-white hover:bg-white/10 rounded-2xl py-6"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleBlock}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-2xl py-6"
                >
                  <Ban className="w-4 h-4 mr-2" />
                  Block User
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Report Form */}
        {view === 'report' && (
          <div>
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h3 className="text-xl font-bold text-white">Report {userName}</h3>
              <button
                onClick={() => setView('main')}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <label className="text-white font-semibold mb-3 block">
                  Why are you reporting this user?
                </label>
                <div className="space-y-2">
                  {Object.entries(REPORT_CATEGORIES).map(([key, { label, description }]) => (
                    <button
                      key={key}
                      onClick={() => setSelectedCategory(key as ReportCategory)}
                      className={`w-full text-left px-4 py-3 rounded-2xl border transition-all ${
                        selectedCategory === key
                          ? 'bg-purple-500/20 border-purple-500/50 text-white'
                          : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
                      }`}
                    >
                      <div className="font-semibold mb-1">{label}</div>
                      <div className="text-xs opacity-80">{description}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-white font-semibold mb-3 block">
                  Additional details (optional)
                </label>
                <Textarea
                  value={reportDescription}
                  onChange={(e) => setReportDescription(e.target.value)}
                  placeholder="Please provide any additional context that might help us investigate..."
                  className="bg-white/10 border-white/20 text-white rounded-2xl min-h-[120px] resize-none"
                  maxLength={500}
                />
                <p className="text-white/40 text-xs mt-2">
                  {reportDescription.length}/500 characters
                </p>
              </div>

              <div className="backdrop-blur-xl bg-blue-500/10 border border-blue-500/30 rounded-2xl p-4">
                <div className="flex gap-3">
                  <Flag className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-white font-semibold mb-1 text-sm">Your report is confidential</h4>
                    <p className="text-white/70 text-xs leading-relaxed">
                      We take reports seriously and will review this within 24 hours. 
                      The user won't know you reported them.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setView('main')}
                  variant="outline"
                  className="flex-1 border-white/20 text-white hover:bg-white/10 rounded-2xl py-6"
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleReport}
                  className="flex-1 bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl py-6"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    'Submitting...'
                  ) : (
                    <>
                      <Flag className="w-4 h-4 mr-2" />
                      Submit Report
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}