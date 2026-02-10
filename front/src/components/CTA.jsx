import React from 'react';

const CTA = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-primary rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-white/10 rounded-full blur-2xl"></div>
          <div className="relative z-10">
            <h2 className="text-3xl lg:text-5xl font-black text-white mb-8">Ready to boost your career?</h2>
            <p className="text-primary-100 text-white/80 text-lg mb-12 max-w-xl mx-auto">
              Join thousands of students and start learning the skills that matter. No long-term commitments, just results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary font-black px-10 py-5 rounded-2xl hover:bg-slate-50 transition-all text-lg">
                Create Free Account
              </button>
              <button className="bg-primary border-2 border-white/30 text-white font-bold px-10 py-5 rounded-2xl hover:bg-white/10 transition-all text-lg">
                See Pricing
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
