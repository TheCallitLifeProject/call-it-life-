import { AlertCircle, RefreshCw, X } from 'lucide-react';
import { Button } from './button';

type ErrorMessageProps = {
  message: string;
  onRetry?: () => void;
  onDismiss?: () => void;
  variant?: 'inline' | 'card' | 'banner';
};

export function ErrorMessage({ message, onRetry, onDismiss, variant = 'card' }: ErrorMessageProps) {
  if (variant === 'inline') {
    return (
      <div className="flex items-center gap-2 text-red-400 text-sm">
        <AlertCircle className="w-4 h-4 flex-shrink-0" />
        <span>{message}</span>
      </div>
    );
  }

  if (variant === 'banner') {
    return (
      <div className="backdrop-blur-xl bg-red-500/10 border border-red-500/30 rounded-2xl p-4">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="text-white font-semibold text-sm mb-1">Something went wrong</p>
            <p className="text-white/70 text-sm">{message}</p>
          </div>
          {onDismiss && (
            <button
              onClick={onDismiss}
              className="text-white/60 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
        {onRetry && (
          <Button
            onClick={onRetry}
            variant="outline"
            className="mt-3 border-red-500/30 text-red-300 hover:bg-red-500/10"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 text-center">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center">
        <AlertCircle className="w-8 h-8 text-red-400" />
      </div>
      <h3 className="text-white font-bold text-lg mb-2">Oops! Something went wrong</h3>
      <p className="text-white/60 mb-6 max-w-md mx-auto">{message}</p>
      {onRetry && (
        <Button
          onClick={onRetry}
          className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Try Again
        </Button>
      )}
    </div>
  );
}

export function EmptyState({ 
  icon, 
  title, 
  message, 
  action 
}: { 
  icon: React.ReactNode; 
  title: string; 
  message: string; 
  action?: { label: string; onClick: () => void } 
}) {
  return (
    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-12 text-center">
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-white font-bold text-xl mb-2">{title}</h3>
      <p className="text-white/60 mb-6 max-w-md mx-auto">{message}</p>
      {action && (
        <Button
          onClick={action.onClick}
          className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl"
        >
          {action.label}
        </Button>
      )}
    </div>
  );
}
