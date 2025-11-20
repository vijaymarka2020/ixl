// components/MittenGroup.tsx
export default function MittenGroup() {
  return (
    <div className="flex gap-1 transform hover:scale-105 transition-transform duration-300">
      {/* Mitten 1 */}
      <svg width="60" height="80" viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Main Shape */}
        <path d="M20 100 C 10 100, 0 90, 0 70 L 0 40 C 0 20, 20 0, 50 0 C 80 0, 100 20, 100 40 L 100 70 C 100 90, 90 100, 80 100" fill="#FCA5A5" stroke="#E11D48" strokeWidth="3"/>
        {/* Thumb */}
        <path d="M0 60 C -10 60, -20 50, -20 30 C -20 10, 0 20, 10 30" fill="#FCA5A5" stroke="#E11D48" strokeWidth="3" transform="translate(10, 10)"/>
        {/* Cuff / Stripes */}
        <rect x="5" y="90" width="90" height="25" rx="5" fill="#FECDD3" stroke="#E11D48" strokeWidth="3"/>
        <line x1="25" y1="90" x2="25" y2="115" stroke="#E11D48" strokeWidth="2" strokeDasharray="4 4"/>
        <line x1="50" y1="90" x2="50" y2="115" stroke="#E11D48" strokeWidth="2" strokeDasharray="4 4"/>
        <line x1="75" y1="90" x2="75" y2="115" stroke="#E11D48" strokeWidth="2" strokeDasharray="4 4"/>
        {/* Pattern on hand */}
        <path d="M20 30 Q 50 40 80 30" stroke="white" strokeWidth="2" fill="none"/>
        <path d="M20 50 Q 50 60 80 50" stroke="white" strokeWidth="2" fill="none"/>
      </svg>

      {/* Mitten 2 (Mirrored roughly for visual variety) */}
      <svg width="60" height="80" viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 100 C 10 100, 0 90, 0 70 L 0 40 C 0 20, 20 0, 50 0 C 80 0, 100 20, 100 40 L 100 70 C 100 90, 90 100, 80 100" fill="#FCA5A5" stroke="#E11D48" strokeWidth="3"/>
        <path d="M100 60 C 110 60, 120 50, 120 30 C 120 10, 100 20, 90 30" fill="#FCA5A5" stroke="#E11D48" strokeWidth="3" transform="translate(-10, 10)"/>
        <rect x="5" y="90" width="90" height="25" rx="5" fill="#FECDD3" stroke="#E11D48" strokeWidth="3"/>
        <line x1="25" y1="90" x2="25" y2="115" stroke="#E11D48" strokeWidth="2" strokeDasharray="4 4"/>
        <line x1="50" y1="90" x2="50" y2="115" stroke="#E11D48" strokeWidth="2" strokeDasharray="4 4"/>
        <line x1="75" y1="90" x2="75" y2="115" stroke="#E11D48" strokeWidth="2" strokeDasharray="4 4"/>
         <path d="M20 30 Q 50 40 80 30" stroke="white" strokeWidth="2" fill="none"/>
        <path d="M20 50 Q 50 60 80 50" stroke="white" strokeWidth="2" fill="none"/>
      </svg>
    </div>
  );
}