import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 glass-nav border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-primary p-1.5 rounded-lg flex items-center justify-center text-white">
            <span className="material-symbols-outlined text-2xl">school</span>
          </div>
          <span className="text-xl font-extrabold tracking-tight">SkillNest</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <a className="text-sm font-semibold hover:text-primary transition-colors" href="#">Workshops</a>
          <a className="text-sm font-semibold hover:text-primary transition-colors" href="#">Courses</a>
          <a className="text-sm font-semibold hover:text-primary transition-colors" href="#">Instructors</a>
          <a className="text-sm font-semibold hover:text-primary transition-colors" href="#">Pricing</a>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/auth" className="text-sm font-semibold px-4 py-2 hover:bg-slate-100 rounded-lg transition-all">
            Log In
          </Link>
          <Link to="/auth" className="bg-primary text-white text-sm font-bold px-5 py-2.5 rounded-lg shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
