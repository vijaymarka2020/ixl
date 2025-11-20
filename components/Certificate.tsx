// components/Certificate.tsx
import React from 'react';

type CertificateProps = {
  topic: string;
  questions: number;
  time: string;
  onPrint: () => void;
  onHome: () => void;
};

export default function Certificate({ topic, questions, time, onPrint, onHome }: CertificateProps) {
  const date = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', month: 'long', day: 'numeric' 
  });

  return (
    <div className="bg-white p-4 md:p-8 min-h-[600px] flex flex-col items-center justify-center animate-in fade-in duration-700">
      {/* Certificate Border Container */}
      <div className="relative bg-[#fffcf5] border-[10px] border-double border-[#1c4f82] w-full max-w-3xl p-10 shadow-2xl text-center font-serif text-[#1c4f82]">
        
        {/* Corner Decorations */}
        <div className="absolute top-2 left-2 w-8 h-8 border-t-4 border-l-4 border-[#d4af37]"></div>
        <div className="absolute top-2 right-2 w-8 h-8 border-t-4 border-r-4 border-[#d4af37]"></div>
        <div className="absolute bottom-2 left-2 w-8 h-8 border-b-4 border-l-4 border-[#d4af37]"></div>
        <div className="absolute bottom-2 right-2 w-8 h-8 border-b-4 border-r-4 border-[#d4af37]"></div>

        {/* Header */}
        <h1 className="text-4xl md:text-5xl font-bold mb-2 text-[#d4af37] uppercase tracking-widest drop-shadow-sm">
          Certificate
        </h1>
        <h2 className="text-xl md:text-2xl font-semibold mb-8 uppercase tracking-wide text-[#1c4f82]/80">
          of Excellence
        </h2>

        <p className="italic text-lg text-gray-600 mb-4">This is to certify that</p>
        
        <div className="text-3xl md:text-4xl font-bold text-[#1c4f82] border-b-2 border-[#1c4f82] pb-2 inline-block mb-6 px-8 font-cursive">
          Super Student
        </div>

        <p className="italic text-lg text-gray-600 mb-4">has achieved a SmartScore of 100 in</p>
        
        <h3 className="text-2xl font-bold text-[#59a606] mb-8">{topic}</h3>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-10 border-t border-b border-gray-200 py-4">
          <div>
             <div className="text-xs text-gray-400 uppercase font-sans">Date</div>
             <div className="font-bold">{date}</div>
          </div>
          <div>
             <div className="text-xs text-gray-400 uppercase font-sans">Questions</div>
             <div className="font-bold">{questions}</div>
          </div>
          <div>
             <div className="text-xs text-gray-400 uppercase font-sans">Time</div>
             <div className="font-bold">{time}</div>
          </div>
        </div>

        {/* Gold Seal */}
        <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12">
          <div className="w-24 h-24 bg-gradient-to-b from-[#fce205] to-[#d4af37] rounded-full flex items-center justify-center shadow-lg border-4 border-white relative">
             <div className="text-center leading-tight">
               <div className="text-[10px] font-bold text-[#8a6d0b] uppercase">SmartScore</div>
               <div className="text-4xl font-extrabold text-white drop-shadow-md">100</div>
             </div>
             {/* Ribbons */}
             <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-4 h-8 bg-[#d4af37] rotate-12 -z-10"></div>
             <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-4 h-8 bg-[#b8860b] -rotate-12 -z-10"></div>
          </div>
        </div>

        {/* Signature */}
        <div className="text-left mt-8">
           <div className="font-cursive text-2xl text-[#1c4f82]">IXL Learning</div>
           <div className="text-xs uppercase border-t border-gray-300 inline-block pt-1 mt-1">Official Signature</div>
        </div>

      </div>

      {/* Action Buttons (Hide when printing) */}
      <div className="mt-8 flex gap-4 print:hidden">
        <button onClick={onPrint} className="bg-[#1c4f82] text-white px-6 py-2 rounded shadow hover:bg-[#143a61]">
          Print Certificate
        </button>
        <button onClick={onHome} className="bg-gray-200 text-gray-700 px-6 py-2 rounded shadow hover:bg-gray-300">
          Back to Topics
        </button>
      </div>
    </div>
  );
}