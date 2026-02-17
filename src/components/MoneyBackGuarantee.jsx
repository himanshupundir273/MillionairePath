import { ChevronDown, Star, Shield, Award } from 'lucide-react';

const MoneyBackGuarantee = () => {
  return (
    <section className="bg-black text-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Left Side - Double Money Back Guarantee */}
          <div className="flex flex-col md:flex-row gap-8 items-start bg-gray-900 border-2 border-gray-800 rounded-2xl p-8 hover:border-orange-500 transition">
            <div className="flex-shrink-0">
              <div className="w-32 h-32 bg-gradient-to-br from-yellow-500 via-orange-500 to-red-500 rounded-full flex items-center justify-center relative shadow-2xl shadow-orange-500/50">
                <div className="absolute inset-2 bg-red-600 rounded-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-white font-bold text-xs">100%</div>
                    <div className="text-white font-bold text-sm">DOUBLE</div>
                    <div className="text-white font-bold text-sm">MONEY</div>
                    <div className="text-yellow-400 font-bold text-xs">GUARANTEE</div>
                  </div>
                </div>
                {/* Star badges around circle */}
                <Star className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-6 h-6 fill-yellow-400 text-yellow-400" />
                <Star className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-6 h-6 fill-yellow-400 text-yellow-400" />
              </div>
            </div>
            
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-4">100% Double Money Back Guarantee</h3>
              <p className="text-gray-400 leading-relaxed">
                We proudly offer a Double Money-Back Guarantee on our courses. If you consistently apply everything taught inside the course for a continuous period of six months and still do not see any positive results, we will not only refund double the amount you originally paid to enroll. To qualify, you must provide valid proof that you implemented the training with full consistency and attended all sessions. If after conducting our official WhatsApp support team review, your detailed proof for review, and once your claim is approved, your double refund will be processed within 24 hours.
              </p>
            </div>
          </div>

          {/* Right Side - Secure Payment Processing */}
          <div className="flex flex-col md:flex-row gap-8 items-start bg-gray-900 border-2 border-gray-800 rounded-2xl p-8 hover:border-blue-500 transition">
            <div className="flex-shrink-0">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center relative shadow-2xl shadow-blue-500/50">
                <Shield className="w-16 h-16 text-white" />
                <div className="absolute -bottom-3 bg-yellow-500 text-black px-3 py-1 rounded-full text-xs font-bold">
                  100% SECURE
                </div>
              </div>
            </div>
            
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-4">Secure Payment Processing</h3>
              <p className="text-gray-400 leading-relaxed">
                Each order is processed through a secure, 256-bit encrypted payment processing gateway to ensure your privacy.
              </p>
              
              {/* Payment methods */}
              <div className="mt-6 flex flex-wrap gap-3">
                <div className="bg-white px-4 py-2 rounded text-black font-bold text-sm">VISA</div>
                <div className="bg-white px-4 py-2 rounded text-black font-bold text-sm">Mastercard</div>
                <div className="bg-blue-600 px-4 py-2 rounded text-white font-bold text-sm">PayPal</div>
                <div className="bg-purple-600 px-4 py-2 rounded text-white font-bold text-sm">UPI</div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="flex justify-center gap-8 mt-12 flex-wrap">
          <div className="flex items-center gap-2 text-gray-400">
            <Shield className="w-5 h-5 text-green-500" />
            <span className="text-sm">SSL Secured</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <Award className="w-5 h-5 text-yellow-500" />
            <span className="text-sm">Verified Business</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400">
            <Star className="w-5 h-5 text-orange-500" />
            <span className="text-sm">1000+ Happy Students</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MoneyBackGuarantee;