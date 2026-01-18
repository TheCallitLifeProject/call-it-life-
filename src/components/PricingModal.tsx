import { Button } from './ui/button';
import { Check, X, Crown, Sparkles, Zap } from 'lucide-react';

type PricingModalProps = {
  onClose: () => void;
  onSelectPlan: (tier: 'standard' | 'premium') => void;
  currentTier: 'free' | 'standard' | 'premium';
};

type PlanFeature = {
  text: string;
  included: boolean;
};

type Plan = {
  id: 'free' | 'standard' | 'premium';
  name: string;
  description?: string;
  price: string;
  priceDetail: string;
  icon: React.ElementType;
  iconColor: string;
  gradientFrom: string;
  gradientTo: string;
  features: PlanFeature[];
  recommended?: boolean;
};

export function PricingModal({ onClose, onSelectPlan, currentTier }: PricingModalProps) {
  const plans: Plan[] = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      priceDetail: 'Forever',
      icon: Sparkles,
      iconColor: 'text-white/60',
      gradientFrom: 'from-white/5',
      gradientTo: 'to-white/5',
      features: [
        { text: 'Create your Life Map', included: true },
        { text: 'Match with your constellation', included: true },
        { text: 'Send and receive messages', included: true },
        { text: 'Give trophies to others', included: true },
        { text: 'See your trophy count', included: true },
        { text: 'Read your trophy messages', included: false },
        { text: 'Advanced matching filters', included: false },
        { text: 'Priority support', included: false },
      ],
    },
    {
      id: 'standard',
      name: 'Standard',
      price: '$9.99',
      priceDetail: 'per month',
      icon: Crown,
      iconColor: 'text-purple-400',
      gradientFrom: 'from-purple-500/20',
      gradientTo: 'to-cyan-500/20',
      features: [
        { text: 'Everything in Free', included: true },
        { text: 'Unlock all trophy messages', included: true },
        { text: 'See who gave you trophies', included: true },
        { text: 'Advanced profile customization', included: true },
        { text: 'Filter matches by location', included: true },
        { text: 'Priority in match queue', included: false },
        { text: 'Exclusive community events', included: false },
        { text: 'Priority support', included: false },
      ],
      recommended: true,
    },
    {
      id: 'premium',
      name: 'Premium',
      description: 'Complete freedom to connect',
      price: '$19.99',
      priceDetail: 'per month',
      icon: Zap,
      iconColor: 'text-cyan-400',
      gradientFrom: 'from-cyan-500/20',
      gradientTo: 'to-blue-500/20',
      features: [
        { text: 'Everything in Standard', included: true },
        { text: 'Priority in match queue', included: true },
        { text: 'Exclusive community events', included: true },
        { text: 'Advanced matching filters', included: true },
        { text: 'Unlimited message history', included: true },
        { text: 'Profile boost (2x visibility)', included: true },
        { text: 'Priority support', included: true },
        { text: 'Early access to new features', included: true },
      ],
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-5xl bg-gradient-to-b from-[#0f172a] to-[#020617] border border-white/10 rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2 font-['Onest:Bold',sans-serif] tracking-tight">
              Choose Your Plan
            </h2>
            <p className="text-white/60">
              Unlock the full the Call It Life project experience
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Plans */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {plans.map((plan) => {
              const Icon = plan.icon;
              const isCurrent = currentTier === plan.id;
              const canUpgrade = plan.id !== 'free' && !isCurrent;

              return (
                <div
                  key={plan.id}
                  className={`backdrop-blur-xl bg-gradient-to-br ${plan.gradientFrom} ${plan.gradientTo} border rounded-3xl p-6 flex flex-col relative ${
                    plan.recommended
                      ? 'border-purple-500/50 shadow-lg shadow-purple-500/20'
                      : 'border-white/10'
                  }`}
                >
                  {plan.recommended && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full text-white text-xs font-bold uppercase tracking-wide">
                      Most Popular
                    </div>
                  )}

                  {/* Plan Header */}
                  <div className="text-center mb-6">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 border border-white/20 mb-4 ${plan.iconColor}`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {plan.name}
                    </h3>
                    {plan.description && (
                      <p className="text-sm text-white/60 mb-2">
                        {plan.description}
                      </p>
                    )}
                    <div className="mb-1">
                      <span className="text-4xl font-bold text-white">
                        {plan.price}
                      </span>
                    </div>
                    <p className="text-white/60 text-sm">{plan.priceDetail}</p>
                  </div>

                  {/* Features */}
                  <div className="flex-1 space-y-3 mb-6">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3">
                        {feature.included ? (
                          <div className="w-5 h-5 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-green-400" />
                          </div>
                        ) : (
                          <div className="w-5 h-5 rounded-full bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <X className="w-3 h-3 text-white/30" />
                          </div>
                        )}
                        <span
                          className={`text-sm ${
                            feature.included ? 'text-white' : 'text-white/40'
                          }`}
                        >
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  {isCurrent ? (
                    <Button
                      disabled
                      className="w-full bg-white/10 text-white/60 rounded-2xl py-6 cursor-not-allowed"
                    >
                      Current Plan
                    </Button>
                  ) : canUpgrade ? (
                    <Button
                      onClick={() => onSelectPlan(plan.id as 'standard' | 'premium')}
                      className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white rounded-2xl py-6 font-semibold"
                    >
                      Upgrade to {plan.name}
                    </Button>
                  ) : (
                    <Button
                      disabled
                      className="w-full bg-white/5 text-white/40 rounded-2xl py-6 cursor-default"
                    >
                      {plan.id === 'free' ? 'Current Plan' : 'Downgrade'}
                    </Button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Additional Info */}
          <div className="mt-8 backdrop-blur-xl bg-white/5 border border-cyan-500/30 rounded-2xl p-6 max-w-3xl mx-auto">
            <div className="flex gap-4">
              <div className="text-3xl">💝</div>
              <div>
                <h4 className="text-white font-semibold mb-2">
                  Why we have a paywall for trophies
                </h4>
                <p className="text-white/70 text-sm leading-relaxed">
                  We want to ensure that every act of kindness on Call It Life is genuine. 
                  By requiring payment to see your own trophies, we prevent people from gaming 
                  the system just to collect accolades. This keeps the focus on authentic connection 
                  and genuine support. Plus, paid subscriptions help us keep the platform ad-free 
                  and maintain a safe, supportive community.
                </p>
              </div>
            </div>
          </div>

          {/* Money Back Guarantee */}
          <div className="mt-6 text-center">
            <p className="text-white/50 text-sm">
              ✓ Cancel anytime • ✓ 30-day money-back guarantee • ✓ Secure payment
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}