import { motion } from 'framer-motion';

export default function TeddyBear({ isHugging, onClick, mood = 'happy' }) {
  const leftArmVariants = {
    idle: { rotate: 0, x: 0, y: 0 },
    hugging: { rotate: 30, x: 15, y: -5, transition: { duration: 0.8, ease: "easeInOut" } }
  };

  const rightArmVariants = {
    idle: { rotate: 0, x: 0, y: 0 },
    hugging: { rotate: -30, x: -15, y: -5, transition: { duration: 0.8, ease: "easeInOut" } }
  };

  return (
    <motion.div 
        className="relative w-64 h-64 sm:w-80 sm:h-80 cursor-pointer z-10"
        onClick={onClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.95 }}
        layout
    >
      <svg viewBox="0 0 200 220" className="w-full h-full drop-shadow-xl overflow-visible">
        {/* Ears */}
        <circle cx="50" cy="60" r="25" fill="#D4A574" />
        <circle cx="150" cy="60" r="25" fill="#D4A574" />
        <circle cx="50" cy="60" r="15" fill="#C68E59" />
        <circle cx="150" cy="60" r="15" fill="#C68E59" />

        {/* Arms (Behind Body) - actually they should be front or back? Usually front for hugging. 
           Let's put them behind first for idle, but they need to come forward?
           Simple 2D: Just put them on the sides.
        */}
        
        {/* Body */}
        <ellipse cx="100" cy="180" rx="60" ry="65" fill="#D4A574" />
        <ellipse cx="100" cy="170" rx="40" ry="45" fill="#F5E6D3" /> {/* Belly */}

        {/* Head */}
        <circle cx="100" cy="100" r="65" fill="#D4A574" />

        {/* Snout */}
        <ellipse cx="100" cy="115" rx="28" ry="22" fill="#F5E6D3" />
        <ellipse cx="100" cy="108" rx="12" ry="9" fill="#3E2723" /> {/* Nose */}
        
        {/* Mouth */}
        {mood === 'sad' ? (
            <path d="M 90 128 Q 100 123 110 128" stroke="#3E2723" strokeWidth="2" fill="transparent" strokeLinecap="round" />
        ) : (
             <path d="M 90 128 Q 100 138 110 128" stroke="#3E2723" strokeWidth="2" fill="transparent" strokeLinecap="round" />
        )}

        {/* Eyes */}
        <g transform="translate(65, 85)">
             {isHugging || mood === 'excited' ? (
                <path d="M 0 10 Q 10 0 20 10" stroke="#3E2723" strokeWidth="3" fill="transparent" strokeLinecap="round" />
             ) : mood === 'sad' ? (
                 <circle cx="10" cy="10" r="4" fill="#3E2723" />
             ) : (
                 <circle cx="10" cy="10" r="5" fill="#3E2723" />
             )}
        </g>
        <g transform="translate(115, 85)">
            {isHugging || mood === 'excited' ? (
                <path d="M 0 10 Q 10 0 20 10" stroke="#3E2723" strokeWidth="3" fill="transparent" strokeLinecap="round" />
             ) : mood === 'sad' ? (
                 <circle cx="10" cy="10" r="4" fill="#3E2723" />
             ) : (
                 <circle cx="10" cy="10" r="5" fill="#3E2723" />
             )}
        </g>

        {/* Heart on Belly */}
        {isHugging && (
            <motion.text 
                x="100" y="180" 
                fontSize="30"
                textAnchor="middle"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [1, 1.2, 1], opacity: 1 }}
                transition={{ repeat: Infinity, duration: 1 }}
            >
                ❤️
            </motion.text>
        )}

        {/* Arms - Rendered last to be on top */}
        {/* Left Arm */}
        <motion.g 
            initial="idle"
            animate={isHugging ? "hugging" : "idle"}
            variants={leftArmVariants}
            style={{ originX: 0.8, originY: 0.2 }} // Pivot near shoulder
        >
             {/* Shoulder is around 50, 130 */}
            <ellipse cx="40" cy="150" rx="22" ry="45" fill="#D4A574" transform="rotate(25, 40, 150)" />
            <circle cx="40" cy="185" r="15" fill="#F5E6D3" transform="rotate(25, 40, 150)" /> {/* Paw pad */}
        </motion.g>

        {/* Right Arm */}
        <motion.g
            initial="idle"
            animate={isHugging ? "hugging" : "idle"}
            variants={rightArmVariants}
             style={{ originX: 0.2, originY: 0.2 }}
        >
             <ellipse cx="160" cy="150" rx="22" ry="45" fill="#D4A574" transform="rotate(-25, 160, 150)" />
             <circle cx="160" cy="185" r="15" fill="#F5E6D3" transform="rotate(-25, 160, 150)" /> {/* Paw pad */}
        </motion.g>

      </svg>
    </motion.div>
  );
}
