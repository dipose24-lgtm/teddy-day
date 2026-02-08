import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TeddyBear from './components/TeddyBear';
import { Heart, Upload, Sparkles } from 'lucide-react';

function App() {
  const [phase, setPhase] = useState('welcome'); // welcome, interaction, message, game, final
  const [noCount, setNoCount] = useState(0);
  const [teddyMood, setTeddyMood] = useState('happy');
  const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 });
  const [uploadedImage, setUploadedImage] = useState(null);
  const [imgError, setImgError] = useState(false);
  const fileInputRef = useRef(null);

  const handleTeddyClick = () => {
    if (phase === 'interaction') {
      setPhase('hugging');
      setTimeout(() => {
        setPhase('message');
      }, 2000);
    }
  };

  const handleStart = () => {
    setPhase('interaction');
  };

  const handleNoClick = () => {
    if (noCount >= 2) {
      // Auto accept on 3rd attempt (0, 1, 2)
      handleYesClick();
      return;
    }

    setNoCount(prev => prev + 1);
    setTeddyMood('sad');
    
    // Move button randomly
    const randomX = (Math.random() - 0.5) * 200;
    const randomY = (Math.random() - 0.5) * 200;
    setNoBtnPosition({ x: randomX, y: randomY });

    setTimeout(() => {
      setTeddyMood('happy');
      setNoBtnPosition({ x: 0, y: 0 });
    }, 800);
  };

  const handleYesClick = () => {
    setTeddyMood('excited');
    setPhase('final');
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-pastel-beige flex flex-col items-center justify-center p-4 overflow-hidden relative">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-baby-pink opacity-30"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: window.innerHeight + 100 
            }}
            animate={{ 
              y: -100,
              x: Math.random() * window.innerWidth 
            }}
            transition={{ 
              duration: 10 + Math.random() * 10, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            style={{ fontSize: `${20 + Math.random() * 30}px` }}
          >
            {Math.random() > 0.5 ? '❤️' : '☁️'}
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {phase === 'welcome' && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="text-center z-10 flex flex-col items-center"
          >
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
            >
               <TeddyBear isHugging={true} mood="happy" />
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl font-playfair text-warm-amber mt-8 mb-4 font-bold">
              A Warm Embrace
            </h1>
            <p className="text-xl font-cormorant text-gray-700 mb-8">
              Everyone needs a cozy hug sometimes
            </p>
            
            <motion.button
              onClick={handleStart}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-warm-amber text-white rounded-full font-playfair text-lg shadow-lg hover:bg-[#C68E59] transition-colors"
            >
              Start
            </motion.button>
          </motion.div>
        )}

        {(phase === 'interaction' || phase === 'hugging' || phase === 'message' || phase === 'game') && (
          <motion.div
            key="interaction"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center z-10 w-full max-w-md"
          >
            <div className="mb-8 relative">
               <TeddyBear 
                  isHugging={phase === 'hugging' || phase === 'message' || phase === 'game'} 
                  onClick={handleTeddyClick} 
                  mood={teddyMood}
               />
               {phase === 'interaction' && (
                 <motion.div
                    className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-white px-4 py-2 rounded-full shadow-md text-warm-amber font-cormorant"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, repeat: Infinity, repeatType: "reverse", duration: 1.5 }}
                 >
                    Tap me!
                 </motion.div>
               )}
            </div>

            <AnimatePresence>
              {(phase === 'message' || phase === 'game') && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1 }}
                  className="text-center bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-white/50 mb-6 max-h-[60vh] overflow-y-auto"
                >
                  <div className="font-cormorant text-lg md:text-xl text-gray-800 leading-relaxed whitespace-pre-line text-left">
                    <p>Brace yourself for being my hunny bunny....sugar plum bear My Valentine.</p>
                    <p className="mt-4">Trust me everytime I'd see one big plushy bear enakku un cheeks dhaan nybagam varum.</p>
                    <p className="mt-4">The first time I see those buchikku buchikkku cheeks for real to the first time those buchikku buchikku cheeks held me tight with kissies on them?</p>
                    <p className="mt-4">I'd say we've indeed a long way down from 13th Nov 2021 haven't we mi amor?</p>
                    <p className="mt-4">Seekirame nerla unakku every year ku plushie vaangi tharendi ammukutty.</p>
                    <p className="mt-4">En baby ku epdillam teddy she wishes for I'll get it right infront of her eyes and gift every damn year.</p>
                    <p className="mt-4">Maybe....</p>
                    <p>Naane kooda teddy dress pottu varalaam as your dear dear hubby bear....</p>
                    <p>Vandha irukki anachuppiyadi...</p>
                    <p>En chellam....buchikkku buchikku cutie pie?</p>
                    
                    <p className="mt-8 font-bold text-warm-amber text-center">
                      With virtual hugs from this big sandal bear,<br/>
                      Yours only,<br/>
                      Your cutie pie.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
               {phase === 'message' && (
                  <motion.div
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     transition={{ delay: 3 }}
                     onAnimationComplete={() => setPhase('game')}
                  />
               )}
            </AnimatePresence>

            <AnimatePresence>
              {phase === 'game' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center gap-6 w-full"
                >
                  <h3 className="font-playfair text-xl md:text-2xl text-warm-amber text-center">
                    What do you say my love? <br/>
                    Spend the rest of our lives cuddling like two koala bears?
                  </h3>
                  
                  <div className="flex gap-4 items-center justify-center w-full h-20 relative">
                    <motion.button
                      onClick={handleYesClick}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 bg-baby-pink text-gray-800 rounded-full font-playfair shadow-md hover:bg-pink-300 transition-colors z-20"
                    >
                      Yes.....or fucking yess....???
                    </motion.button>

                    <motion.button
                      onClick={handleNoClick}
                      animate={noBtnPosition}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      className="px-6 py-3 bg-gray-200 text-gray-600 rounded-full font-playfair shadow-sm hover:bg-gray-300 transition-colors"
                    >
                      No
                    </motion.button>
                  </div>

                  <p className="text-sm font-cormorant text-gray-500 italic mt-2">
                    PS: YOU DO NOT GET A NO MISSY.
                  </p>
                  
                  {noCount >= 3 && (
                     <motion.p 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }} 
                        className="text-warm-amber font-cormorant italic"
                     >
                        I knew you couldn't resist! 🧸
                     </motion.p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {phase === 'final' && (
          <motion.div
            key="final"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center z-10 w-full max-w-md"
          >
             <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="mb-6"
             >
                <Sparkles className="text-warm-amber w-12 h-12" />
             </motion.div>

            <div className="bg-white p-4 pb-8 rounded-lg shadow-xl transform rotate-1 border-2 border-warm-amber/20 w-full">
              <div 
                className="aspect-[4/5] bg-gray-100 rounded-sm mb-4 overflow-hidden relative border border-gray-200 flex items-center justify-center"
              >
                {!imgError ? (
                  <img 
                    src="/cuddle.jpg" 
                    alt="Us" 
                    className="w-full h-full object-cover absolute inset-0 z-10"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-6xl opacity-20 filter grayscale">
                    🧸
                  </div>
                )}
                
                {/* Decoration */}
                <div className="absolute top-2 right-2 text-2xl opacity-50 rotate-12 z-20">🐾</div>
                <div className="absolute bottom-2 left-2 text-2xl opacity-50 -rotate-12 z-20">🐾</div>
              </div>
              
              <p className="text-center font-playfair text-lg text-warm-amber font-semibold leading-relaxed px-2">
                The first proper neck bite I ever got from that squishy bear. Day filled with bites and kissies and every form of dirtiness romance at the peak but under the face of an innocent bear couple. Yup. That is so damn us madam ji.
              </p>
            </div>
            
            <motion.div 
                className="mt-8 flex gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
            >
                <TeddyBear isHugging={true} mood="happy" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
