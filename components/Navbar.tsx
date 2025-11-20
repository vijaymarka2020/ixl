// components/Navbar.tsx
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="w-full bg-[#59a606] h-12 flex items-center justify-between px-3 md:px-12 select-none">
      {/* Left: Logo */}
      <div className="flex items-center">
        <Link href="/" className="bg-white/10 p-1 rounded hover:bg-white/20 transition">
          {/* IXL Logo Mockup */}
          <div className="flex items-end h-6">
            <span className="text-white font-extrabold text-2xl italic tracking-tighter leading-none" style={{ fontFamily: 'serif' }}>IXL</span>
          </div>
        </Link>
      </div>

      {/* Right: Mobile Icons & Desktop Menu */}
      <div className="flex items-center gap-3">
        
        {/* Search Icon (Mobile) */}
        <button className="text-white md:hidden">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </button>

        {/* Join Now Button */}
        <button className="bg-[#84c52a] text-white text-sm font-bold px-3 py-1.5 rounded shadow-[0_2px_0_#4c8f05] active:translate-y-[1px] active:shadow-none">
          Join now
        </button>

        {/* Hamburger Menu (Mobile) */}
        <button className="text-white md:hidden ml-1">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </button>

        {/* Desktop Links (Hidden on Mobile) */}
        <div className="hidden md:flex gap-4 text-white text-sm font-medium ml-4">
          <span>Learning</span>
          <span>Analytics</span>
        </div>
      </div>
    </nav>
  );
}