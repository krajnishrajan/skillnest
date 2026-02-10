import React from 'react';

// Avatar images from original HTML
const avatars = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBdUg3_v2-IIBAMqa8yRx8CjKnbj7ysrrLzC0abBJ_zdZkKdddeWcdUMyiPdUcS7oUDq1G9ZqnNdM4paH6U-0x8PPorL6IhnLGN_MJ_mLmvq_aH56e6mJjrATeJ_ZKb0gclGhRtKG4KXefkIo2sCoMFCfvLS-7YsZQlxho-tyC5qeGkfiFHm7fz9Ix3bOUTZXgLEdP5O_ne60mjQFG2jbAU98dA4fp9rzx4D76iQJq2OvRs4_HaQw7vJoZYVO8p8jClxOq4aXTD2g2Q',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDqGPIVFg6bEuvfmJhK5vVSpUC2p_olEPDiCB8uJm48QYg0uFHiUAFTRGWMaXyKLA571BW1Nv4zPNH4Cx0tHAs90kXCnLr2HcWhVrj7utCbiSlLLmXQu_Ra-EPiEwEhwy3Z-hgOzzpo6BW7Muns_H4M2rDpW_Va7hb5rSStAR66Klz-rk6QVvBlORoESbP0gwNLeyJ_N0qr4HRyCJyTbKDMdrai2hnoIvtBMjiPu02tm0oUoYdGVcUxv4YCjs4G04IMOqK8VCJfH1j0',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCc1sRt8ZbxX1fQDedP8sZcvsGpd8XzbzsV_o4VmxFF0pXSLtpX0Wdv9EpaySOiSedhTuVMyTial27s-sYnSJjwie-skKIfl0p_u-7sbb8PyCnLbSMGOL-BxZRxPjuTK22naUHpNqy2nbp7yNIiJeOxghXy5AQqkjuVyM5SRLpdyQayS6NuG1kNY9aztGT1tFDndWewptZwUWHwF4vDMQ5vkM33TzO0EISAV-czwVxcmArC9Ld-3uI8hxQekoRIYTSuGXYTs-QXrn2a'
];

const Hero = () => {
  return (
    <section className="relative pt-12 pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-teal/10 text-accent-teal text-xs font-bold mb-6 tracking-wide uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-teal opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-teal"></span>
            </span>
            New: Intensive 48-Hour Bootcamps
          </div>
          <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] mb-6 tracking-tight text-slate-900">
            Master New Skills in <span className="text-primary">Hours</span>, Not Weeks.
          </h1>
          <p className="text-lg lg:text-xl text-slate-600 leading-relaxed mb-8 max-w-xl">
            Connecting ambitious students with industry-leading short courses and hands-on workshops designed for the modern workplace.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-primary text-white font-bold px-8 py-4 rounded-xl shadow-xl shadow-primary/30 hover:scale-[1.02] transition-all flex items-center gap-2">
              Start Learning <span className="material-symbols-outlined">arrow_forward</span>
            </button>
            <button className="bg-white border border-slate-200 font-bold px-8 py-4 rounded-xl shadow-sm hover:bg-slate-50 transition-all">
              Browse All
            </button>
          </div>
          <div className="mt-10 flex items-center gap-4 text-sm text-slate-500">
            <div className="flex -space-x-2">
              {avatars.map((avatar, i) => (
                <div key={i} className={`w-8 h-8 rounded-full ${i === 0 ? 'bg-slate-200' : i === 1 ? 'bg-slate-300' : 'bg-slate-400'} border-2 border-white flex items-center justify-center overflow-hidden`}>
                  <img alt="Avatar" src={avatar} />
                </div>
              ))}
            </div>
            <span>Joined by <strong>50,000+</strong> students this month</span>
          </div>
        </div>
        <div className="relative flex justify-center">
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-linear-to-br from-primary/5 via-accent-teal/5 to-transparent rounded-full blur-3xl"></div>
          <div className="relative w-full max-w-[500px] aspect-square bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex items-center justify-center p-4">
            <div className="w-full h-full rounded-4xl bg-slate-100 flex items-center justify-center">
              <div className="flex flex-col items-center gap-4 text-center p-8">
                <div className="text-primary">
                  <span className="material-symbols-outlined text-[120px] leading-none">auto_awesome</span>
                </div>
                <h3 className="text-xl font-bold">Interactive Learning Platform</h3>
                <div className="space-y-2 w-full max-w-[200px]">
                  <div className="h-2 w-full bg-slate-200 rounded-full"></div>
                  <div className="h-2 w-3/4 bg-slate-200 rounded-full mx-auto"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
