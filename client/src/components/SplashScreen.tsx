import { FC } from 'react';
import { motion } from 'framer-motion';

interface SplashScreenProps {
  hidden: boolean;
}

const SplashScreen: FC<SplashScreenProps> = ({ hidden }) => {
  return (
    <div className={`splash-screen ${hidden ? 'splash-hidden' : ''}`}>
      <div className="text-center">
        <motion.div 
          className="flex justify-center items-center mb-4"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div 
            className="w-32 h-32 relative"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <img 
              src="/images/roadmate-logo.png" 
              alt="RoadMate Logo" 
              className="w-full h-full object-contain"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = '/roadmate-logo.png';
              }}
            />
          </motion.div>
        </motion.div>
        <motion.h1 
          className="text-white text-3xl font-bold font-sans"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          RoadMate
        </motion.h1>
        <motion.p 
          className="text-white/80 mt-2"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Your roadside assistance companion
        </motion.p>
      </div>
    </div>
  );
};

export default SplashScreen;
