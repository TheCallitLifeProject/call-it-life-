import { X, Copy, Check, Bitcoin, ExternalLink, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';

type BitcoinTipModalProps = {
  userName: string;
  bitcoinAddress: string;
  onClose: () => void;
};

export function BitcoinTipModal({ userName, bitcoinAddress, onClose }: BitcoinTipModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(bitcoinAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      console.log('Backdrop clicked, closing modal');
      onClose();
    }
  };

  const handleBackClick = () => {
    console.log('Back button clicked, closing modal');
    onClose();
  };

  const handleCloseClick = () => {
    console.log('X button clicked, closing modal');
    onClose();
  };

  // Generate QR code URL using a QR code API
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=bitcoin:${bitcoinAddress}`;

  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={handleBackdropClick}
    >
      <div className="backdrop-blur-xl bg-[#020617]/95 border border-white/10 rounded-3xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <button
            onClick={handleBackClick}
            className="text-white/60 hover:text-white transition-colors flex items-center gap-2"
          >
            <ArrowLeft className="w-6 h-6" />
            <span className="text-sm font-medium">Back</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center">
              <Bitcoin className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Tip {userName}</h3>
              <p className="text-white/60 text-sm">Send Bitcoin directly</p>
            </div>
          </div>
          <button
            onClick={handleCloseClick}
            className="text-white/60 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* QR Code */}
          <div className="flex justify-center">
            <div className="p-4 bg-white rounded-2xl">
              <img
                src={qrCodeUrl}
                alt="Bitcoin QR Code"
                className="w-64 h-64"
              />
            </div>
          </div>

          {/* Bitcoin Address */}
          <div>
            <label className="text-white/80 text-sm font-medium mb-2 block">
              Bitcoin Address
            </label>
            <div className="relative">
              <input
                type="text"
                value={bitcoinAddress}
                readOnly
                className="w-full px-4 py-3 pr-12 bg-white/5 border border-white/10 rounded-xl text-white text-sm font-mono focus:outline-none focus:border-purple-500/50"
              />
              <button
                onClick={handleCopy}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                title="Copy address"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <Copy className="w-4 h-4 text-white/60" />
                )}
              </button>
            </div>
            {copied && (
              <p className="text-green-400 text-xs mt-2">
                Address copied to clipboard
              </p>
            )}
          </div>

          {/* Instructions */}
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4">
            <h4 className="text-white font-semibold text-sm mb-2">How to send:</h4>
            <ol className="text-white/70 text-sm space-y-1">
              <li>1. Scan the QR code with your Bitcoin wallet app</li>
              <li>2. Or copy the address and paste it in your wallet</li>
              <li>3. Enter the amount you'd like to send</li>
              <li>4. Confirm and send the transaction</li>
            </ol>
          </div>

          {/* Warning */}
          <div className="backdrop-blur-xl bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4">
            <p className="text-amber-200 text-xs">
              ⚠️ <span className="font-semibold">Important:</span> Only send Bitcoin (BTC) to this address. Sending other cryptocurrencies may result in permanent loss.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/10">
          <Button
            onClick={handleBackClick}
            className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-xl py-3 font-semibold"
          >
            Back to Profile
          </Button>
        </div>
      </div>
    </div>
  );
}