import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, CheckCircle2, ShieldAlert } from 'lucide-react';
import API from '../utils/api';

const BackendStatus = () => {
  const [status, setStatus] = useState('checking'); // checking, connecting, online, offline
  const [showToast, setShowToast] = useState(false);
  const [progress, setProgress] = useState(0);
  const [responseTime, setResponseTime] = useState(null);

  useEffect(() => {
    let isMounted = true;
    let progressInterval;
    let checkTimeout;

    // Start a timeout to check if backend is sleeping (no response after 1.5 seconds)
    checkTimeout = setTimeout(() => {
      if (isMounted && status === 'checking') {
        setStatus('connecting');
        setShowToast(true);
        // Start simulated progress bar for Render boot time (approx 45 seconds)
        progressInterval = setInterval(() => {
          setProgress((prev) => {
            if (prev >= 98) return prev;
            return prev + 1;
          });
        }, 450);
      }
    }, 1500);

    const startTime = Date.now();

    // Perform health check ping to wake up the Express service
    API.get('/health')
      .then((res) => {
        if (isMounted && res.data && res.data.status === 'OK') {
          const duration = ((Date.now() - startTime) / 1000).toFixed(2);
          setResponseTime(duration);
          setStatus('online');
          setProgress(100);
          
          // If we had shown the warming up toast, show the success message then close
          if (status === 'connecting' || showToast) {
            setTimeout(() => {
              if (isMounted) setShowToast(false);
            }, 3000);
          } else {
            // If it connected instantly, show a quick visual confirmation and fade out
            setShowToast(true);
            setTimeout(() => {
              if (isMounted) setShowToast(false);
            }, 2500);
          }
        }
      })
      .catch((err) => {
        console.error('[BACKEND WARMUP FAILED]', err.message);
        if (isMounted) {
          setStatus('offline');
          setShowToast(true);
        }
      })
      .finally(() => {
        clearTimeout(checkTimeout);
        if (progressInterval) clearInterval(progressInterval);
      });

    return () => {
      isMounted = false;
      clearTimeout(checkTimeout);
      if (progressInterval) clearInterval(progressInterval);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col items-start gap-3 pointer-events-none">
      {/* Toast Notification Box */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="pointer-events-auto w-80 sm:w-96 glass-card rounded-lg border border-glassBorder p-4 shadow-[0_15px_35px_rgba(0,0,0,0.8)] relative overflow-hidden backdrop-blur-md"
          >
            {/* Top accent line */}
            <div
              className={`absolute top-0 left-0 w-full h-[3px] transition-colors duration-500 ${
                status === 'online'
                  ? 'bg-neonGreen'
                  : status === 'offline'
                  ? 'bg-red-500'
                  : 'bg-gradient-to-r from-neonPurple to-neonCyan'
              }`}
            ></div>

            <div className="flex gap-3">
              {/* Icon Panel */}
              <div className="shrink-0 mt-0.5">
                {status === 'online' ? (
                  <div className="p-2 rounded bg-neonGreen/10 border border-neonGreen/30 text-neonGreen animate-pulse">
                    <CheckCircle2 className="w-5 h-5 text-glow-green" />
                  </div>
                ) : status === 'offline' ? (
                  <div className="p-2 rounded bg-red-500/10 border border-red-500/30 text-red-400">
                    <ShieldAlert className="w-5 h-5" />
                  </div>
                ) : (
                  <div className="p-2 rounded bg-neonPurple/10 border border-neonPurple/30 text-neonCyan animate-spin-slow">
                    <Cpu className="w-5 h-5 shadow-neon-cyan" />
                  </div>
                )}
              </div>

              {/* Console logs text */}
              <div className="flex flex-col gap-1 w-full">
                <div className="flex justify-between items-center">
                  <span className="font-orbitron text-[9px] tracking-widest text-gray-500 uppercase font-semibold">
                    {status === 'online' ? 'System Uplink Stable' : status === 'offline' ? 'System Uplink Failure' : 'Secure Core Synchronization'}
                  </span>
                  {status === 'connecting' && (
                    <span className="font-mono text-[9px] text-neonCyan animate-pulse">
                      {progress}%
                    </span>
                  )}
                </div>

                <h4 className="font-orbitron font-extrabold text-xs text-white uppercase tracking-wider">
                  {status === 'online'
                    ? 'CORE CONNECTED'
                    : status === 'offline'
                    ? 'DATABASE CONNECTION ERROR'
                    : 'WAKING CLOUD SERVERS'}
                </h4>

                <p className="text-gray-400 font-mono text-[10px] leading-relaxed mt-0.5">
                  {status === 'online'
                    ? `Secure Node uplink established in ${responseTime}s. Cloud databases synced.`
                    : status === 'offline'
                    ? 'Uplink failed. Local replica is running, but network database could not be reached.'
                    : 'Node API is spinning up from deep sleep (Render Free Tier). Please wait while system variables hydrate...'}
                </p>

                {/* Progress bar */}
                {status === 'connecting' && (
                  <div className="w-full bg-darkCanvas/60 rounded-full h-1 mt-2.5 overflow-hidden border border-white/5">
                    <motion.div
                      className="bg-gradient-to-r from-neonPurple to-neonCyan h-full shadow-neon-cyan"
                      style={{ width: `${progress}%` }}
                      transition={{ duration: 0.3 }}
                    ></motion.div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Persistent Pulsing LED Status Dot */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="pointer-events-auto flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border border-glassBorder backdrop-blur-md shadow-lg"
      >
        <div className="relative flex h-2 w-2">
          {status === 'online' ? (
            <>
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_#10b981]"></span>
            </>
          ) : status === 'offline' ? (
            <>
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500 shadow-[0_0_8px_#ef4444]"></span>
            </>
          ) : (
            <>
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500 shadow-[0_0_8px_#f59e0b]"></span>
            </>
          )}
        </div>
        <span className="font-orbitron text-[8px] tracking-widest text-gray-400 uppercase font-black">
          {status === 'online'
            ? 'API: ONLINE'
            : status === 'offline'
            ? 'API: OFFLINE'
            : status === 'connecting'
            ? 'API: HYDRATING'
            : 'API: SYNCING'}
        </span>
      </motion.div>
    </div>
  );
};

export default BackendStatus;
