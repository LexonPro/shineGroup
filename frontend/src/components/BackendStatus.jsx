import { useEffect } from 'react';
import API from '../utils/api';

const BackendStatus = () => {
  useEffect(() => {
    // Perform silent background health check ping to wake up the Express service immediately on mount
    API.get('/health')
      .catch((err) => {
        console.error('[SILENT BACKGROUND WARMUP FAILED]', err.message);
      });
  }, []);

  return null;
};

export default BackendStatus;
