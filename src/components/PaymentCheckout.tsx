import { useState } from 'react';
import { Button } from './ui/button';
import { X, CreditCard, Lock, ArrowLeft, Check } from 'lucide-react';

type PaymentCheckoutProps = {
  tier: 'standard' | 'premium';
  onClose: () => void;
  onComplete: (tier: 'standard' | 'premium') => void;
  onBack: () => void;
};

export function PaymentCheckout({ tier, onClose, onComplete, onBack }: PaymentCheckoutProps) {
  const [step, setStep] = useState<'payment' | 'processing' | 'success'>('payment');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [nameOnCard, setNameOnCard] = useState('');
  const [billingZip, setBillingZip] = useState('');
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const tierDetails = {
    standard: {
      name: 'Standard',
      price: '$9.99',
      pricePerYear: '$99.99',
      color: 'from-purple-500 to-cyan-500',
    },
    premium: {
      name: 'Premium',
      price: '$19.99',
      pricePerYear: '$199.99',
      color: 'from-cyan-500 to-blue-500',
    },
  };

  const currentTier = tierDetails[tier];

  // Format card number with spaces
  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
    return formatted.substring(0, 19); // Max 16 digits + 3 spaces
  };

  // Format expiry as MM/YY
  const formatExpiry = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4);
    }
    return cleaned;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    setCardNumber(formatted);
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiry(e.target.value);
    setExpiry(formatted);
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').substring(0, 4);
    setCvv(value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!cardNumber || !expiry || !cvv || !nameOnCard || !billingZip || !agreeToTerms) {
      return;
    }

    setStep('processing');

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    setStep('success');

    // Complete after showing success
    setTimeout(() => {
      onComplete(tier);
    }, 1500);
  };

  const isFormValid = cardNumber.replace(/\s/g, '').length === 16 && 
                      expiry.length === 5 && 
                      cvv.length >= 3 && 
                      nameOnCard.trim() !== '' && 
                      billingZip.trim() !== '' &&
                      agreeToTerms;

  if (step === 'processing') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
        
        <div className="relative backdrop-blur-xl bg-gradient-to-b from-[#0f172a] to-[#020617] border border-white/10 rounded-3xl p-12 text-center max-w-md">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">
            Processing Payment
          </h3>
          <p className="text-white/60">
            Securely processing your payment...
          </p>
        </div>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
        
        <div className="relative backdrop-blur-xl bg-gradient-to-b from-[#0f172a] to-[#020617] border border-white/10 rounded-3xl p-12 text-center max-w-md">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 flex items-center justify-center">
            <Check className="w-12 h-12 text-green-400" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">
            Payment Successful!
          </h3>
          <p className="text-white/60 mb-4">
            Welcome to {currentTier.name}! Your subscription is now active.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/30 to-cyan-500/30 border border-purple-400/30">
            <span className="text-cyan-300 font-semibold text-sm">
              Unlocking your trophies...
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-3xl bg-gradient-to-b from-[#0f172a] to-[#020617] border border-white/10 rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-2xl font-bold text-white">
                Checkout
              </h2>
              <p className="text-white/60 text-sm">
                Complete your {currentTier.name} subscription
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-2xl mx-auto space-y-6">
            {/* Order Summary */}
            <div className={`backdrop-blur-xl bg-gradient-to-r ${currentTier.color}/10 border border-purple-500/30 rounded-3xl p-6`}>
              <h3 className="text-white font-bold text-lg mb-4">Order Summary</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-white/80">Call It Life {currentTier.name}</span>
                  <span className="text-white font-bold text-xl">{currentTier.price}/mo</span>
                </div>
                <div className="border-t border-white/10 pt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-sm">Billed monthly</span>
                    <span className="text-white/60 text-sm">Cancel anytime</span>
                  </div>
                </div>
                <div className="mt-2 p-3 rounded-xl bg-white/5 border border-white/10">
                  <p className="text-purple-300 text-sm font-medium">
                    💡 Save 20% with annual billing ({currentTier.pricePerYear}/year)
                  </p>
                </div>
              </div>
            </div>

            {/* Payment Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6">
                <h3 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Payment Information
                </h3>

                <div className="space-y-4">
                  {/* Card Number */}
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Card Number
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={handleCardNumberChange}
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500/50 transition-colors"
                      required
                    />
                  </div>

                  {/* Expiry and CVV */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        value={expiry}
                        onChange={handleExpiryChange}
                        placeholder="MM/YY"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500/50 transition-colors"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">
                        CVV
                      </label>
                      <input
                        type="text"
                        value={cvv}
                        onChange={handleCvvChange}
                        placeholder="123"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500/50 transition-colors"
                        required
                      />
                    </div>
                  </div>

                  {/* Name on Card */}
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Name on Card
                    </label>
                    <input
                      type="text"
                      value={nameOnCard}
                      onChange={(e) => setNameOnCard(e.target.value)}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500/50 transition-colors"
                      required
                    />
                  </div>

                  {/* Billing ZIP */}
                  <div>
                    <label className="block text-white/80 text-sm font-medium mb-2">
                      Billing ZIP Code
                    </label>
                    <input
                      type="text"
                      value={billingZip}
                      onChange={(e) => setBillingZip(e.target.value)}
                      placeholder="12345"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-purple-500/50 transition-colors"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Terms Agreement */}
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreeToTerms}
                  onChange={(e) => setAgreeToTerms(e.target.checked)}
                  className="mt-1 w-5 h-5 rounded bg-white/10 border-white/20 text-purple-500 focus:ring-purple-500/50 cursor-pointer"
                />
                <label htmlFor="terms" className="text-white/70 text-sm cursor-pointer">
                  I agree to the <a href="#" className="text-purple-400 hover:text-purple-300 underline">Terms of Service</a> and <a href="#" className="text-purple-400 hover:text-purple-300 underline">Privacy Policy</a>. I understand that I'll be charged {currentTier.price} monthly and can cancel anytime.
                </label>
              </div>

              {/* Security Notice */}
              <div className="backdrop-blur-xl bg-green-500/10 border border-green-500/30 rounded-2xl p-4">
                <div className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-green-400 font-semibold text-sm mb-1">
                      Secure Payment
                    </p>
                    <p className="text-white/60 text-xs">
                      Your payment information is encrypted and secure. We use industry-standard SSL encryption.
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={!isFormValid}
                className={`w-full bg-gradient-to-r ${currentTier.color} hover:opacity-90 text-white rounded-2xl py-6 font-bold text-lg disabled:opacity-40 disabled:cursor-not-allowed transition-all`}
              >
                Pay {currentTier.price} and Subscribe
              </Button>

              <p className="text-center text-white/40 text-xs">
                Cancel anytime • 30-day money-back guarantee
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
