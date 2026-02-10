import React from 'react';

const features = [
  {
    icon: 'workspace_premium',
    title: 'Expert-led Sessions',
    description: 'Learn directly from industry professionals with years of real-world experience at top tech companies.',
    bgColor: 'bg-primary/10',
    textColor: 'text-primary',
    hoverBg: 'group-hover:bg-primary'
  },
  {
    icon: 'calendar_month',
    title: 'Flexible Scheduling',
    description: 'Choose workshops that fit your busy student lifestyle. Night classes and weekend intensives available.',
    bgColor: 'bg-accent-teal/10',
    textColor: 'text-accent-teal',
    hoverBg: 'group-hover:bg-accent-teal'
  },
  {
    icon: 'verified',
    title: 'Verified Certificates',
    description: 'Earn industry-recognized certificates upon completion that you can share directly to your LinkedIn profile.',
    bgColor: 'bg-accent-orange/10',
    textColor: 'text-accent-orange',
    hoverBg: 'group-hover:bg-accent-orange'
  }
];

const Features = () => {
  return (
    <section className="py-24 px-6 overflow-hidden relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <h2 className="text-4xl font-black mb-6">Why Choose SkillNest</h2>
          <p className="text-slate-600 leading-relaxed">
            Designed for students who want to skip the fluff and gain practical, industry-recognized experience through curated pathways.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {features.map((feature, index) => (
            <div key={index} className="group bg-white p-10 rounded-3xl shadow-xl shadow-slate-200/40 hover:-translate-y-2 transition-all duration-300">
              <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center ${feature.textColor} mb-8 ${feature.hoverBg} group-hover:text-white transition-all`}>
                <span className="material-symbols-outlined text-3xl">{feature.icon}</span>
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"></div>
    </section>
  );
};

export default Features;
