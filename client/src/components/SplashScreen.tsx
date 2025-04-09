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
          <div className="w-20 h-20 relative">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center absolute inset-0 m-auto">
              <motion.i 
                className="fa-solid fa-car-side text-4xl text-primary"
                initial={{ rotate: -45 }}
                animate={{ rotate: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              ></motion.i>
            </div>
            <motion.div 
              className="absolute inset-0 m-auto w-20 h-20 rounded-full border-2 border-secondary"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [0.8, 1.2, 1], opacity: [0, 0.8, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "loop"
              }}
            ></motion.div>
          </div>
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
