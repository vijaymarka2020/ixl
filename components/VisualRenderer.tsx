// components/VisualRenderer.tsx
import React from 'react';
import MittenGroup from './MittenGroup';

type VisualProps = {
  type: string;
  data: any;
};

export default function VisualRenderer({ type, data }: VisualProps) {
  
  // 1. Skip Counting (Mittens)
  if (type === 'visual-count' && data.item === 'mitten') {
    return (
      <div className="flex gap-6 flex-wrap justify-center">
        {Array.from({ length: data.count }).map((_, i) => (
          <MittenGroup key={i} />
        ))}
      </div>
    );
  }

  // 2. Counting Stars (Class I)
  if (type === 'visual-count' && data.item === 'star') {
    return (
      <div className="flex gap-4 flex-wrap justify-center max-w-md">
        {Array.from({ length: data.count }).map((_, i) => (
           <svg key={i} width="50" height="50" viewBox="0 0 24 24" fill="#FCD34D" stroke="#F59E0B" strokeWidth="2" className="drop-shadow-sm">
             <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
           </svg>
        ))}
      </div>
    );
  }

  // 3. Place Value Blocks (Class II)
  if (type === 'place-value') {
    return (
      <div className="flex gap-8 items-end justify-center">
        {/* Tens Rods */}
        <div className="flex gap-2">
          {Array.from({ length: data.tens }).map((_, i) => (
            <div key={`ten-${i}`} className="w-4 h-40 bg-blue-400 border border-blue-600 grid grid-rows-10 shadow-sm">
              {Array.from({ length: 9 }).map((_, j) => <div key={j} className="border-b border-blue-500/50 w-full h-full"></div>)}
            </div>
          ))}
        </div>
        {/* Ones Cubes */}
        <div className="flex gap-1 flex-wrap max-w-[100px]">
          {Array.from({ length: data.ones }).map((_, i) => (
            <div key={`one-${i}`} className="w-4 h-4 bg-yellow-400 border border-yellow-600 shadow-sm"></div>
          ))}
        </div>
      </div>
    );
  }

  // 4. Fraction Pie Charts (Class III)
  if (type === 'fraction-pie') {
    const total = data.groups; // Denominator
    const shaded = data.count; // Numerator
    const radius = 50;
    const center = 50;
    
    const getCoordinatesForPercent = (percent: number) => {
      const x = center + radius * Math.cos(2 * Math.PI * percent);
      const y = center + radius * Math.sin(2 * Math.PI * percent);
      return [x, y];
    };

    return (
      <div className="flex justify-center transform scale-125">
        <svg width="150" height="150" viewBox="0 0 100 100" className="transform -rotate-90">
          <circle cx="50" cy="50" r="48" fill="white" stroke="#0072ce" strokeWidth="2" />
          {Array.from({ length: shaded }).map((_, i) => {
            const startAngle = i / total;
            const endAngle = (i + 1) / total;
            const [startX, startY] = getCoordinatesForPercent(startAngle);
            const [endX, endY] = getCoordinatesForPercent(endAngle);
            const largeArcFlag = 1 / total > 0.5 ? 1 : 0;
            const pathData = `M ${center} ${center} L ${startX} ${startY} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY} Z`;
            return <path key={i} d={pathData} fill="#a3e635" stroke="#4d7c0f" strokeWidth="1" />;
          })}
          {Array.from({ length: total }).map((_, i) => {
             const [x, y] = getCoordinatesForPercent(i / total);
             return <line key={i} x1={center} y1={center} x2={x} y2={y} stroke="#0072ce" strokeWidth="1" />
          })}
        </svg>
      </div>
    );
  }

  // 5. Interactive Clock (Class II)
  if (type === 'time-clock') {
    const hour = data.tens;
    const minute = data.ones;
    const minuteAngle = minute * 6; 
    const hourAngle = (hour * 30) + (minute * 0.5); 

    return (
      <div className="flex justify-center py-4">
        <div className="relative w-48 h-48 rounded-full border-4 border-gray-700 bg-white shadow-xl flex items-center justify-center">
           {[12, 3, 6, 9].map((n, i) => (
              <div key={n} className={`absolute font-bold text-gray-600 ${n===12?'top-2':n===6?'bottom-2':n===9?'left-3':'right-3'}`}>{n}</div>
           ))}
           <div className="absolute w-3 h-3 bg-black rounded-full z-20 shadow-sm"></div>
           {/* Hour Hand */}
           <div className="absolute w-1.5 h-12 bg-black origin-bottom rounded-t z-10 shadow-sm" style={{ transform: `translateY(-50%) rotate(${hourAngle}deg)` }}></div>
           {/* Minute Hand */}
           <div className="absolute w-1 h-16 bg-red-500 origin-bottom rounded-t z-0 shadow-sm" style={{ transform: `translateY(-50%) rotate(${minuteAngle}deg)` }}></div>
        </div>
      </div>
    );
  }

  // 6. Money / Coins (Class II)
  if (type === 'money-coins') {
    return (
      <div className="flex flex-col gap-6 items-center">
        <div className="flex gap-2">
          {Array.from({ length: data.tens }).map((_, i) => (
             <div key={`dime-${i}`} className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-100 to-gray-300 border-2 border-gray-400 flex items-center justify-center shadow-md">
               <span className="text-[10px] font-bold text-gray-600">10¢</span>
             </div>
          ))}
        </div>
        <div className="flex gap-2">
          {Array.from({ length: data.ones }).map((_, i) => (
             <div key={`penny-${i}`} className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-300 to-orange-600 border-2 border-orange-800 flex items-center justify-center shadow-md">
               <span className="text-xs font-bold text-white drop-shadow-md">1¢</span>
             </div>
          ))}
        </div>
      </div>
    );
  }

  // 7. Geometry Shapes (Class III)
  if (type === 'geometry') {
    const isTri = data.item === 'shape-triangle';
    const isSq = data.item === 'shape-square';
    const isPent = data.item === 'shape-pentagon';

    return (
      <div className="flex justify-center">
        <svg width="200" height="200" viewBox="0 0 100 100" className="drop-shadow-lg">
          {isTri && <polygon points="50,15 90,85 10,85" fill="#A78BFA" stroke="#7C3AED" strokeWidth="3" />}
          {isSq && <rect x="20" y="20" width="60" height="60" fill="#60A5FA" stroke="#2563EB" strokeWidth="3" />}
          {isPent && <polygon points="50,10 90,40 75,90 25,90 10,40" fill="#F472B6" stroke="#DB2777" strokeWidth="3" />}
        </svg>
      </div>
    );
  }

  return <div>Visual data error</div>;
}