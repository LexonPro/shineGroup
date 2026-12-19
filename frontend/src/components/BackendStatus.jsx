import { useEffect } from 'react';
import API from '../utils/api';

const BackendStatus = () => {
  useEffect(() => {
    // Silent warmup ping to wake sleeping serverless/free-tier API instances
    API.get('/health').catch(() => {});
  }, []);

  return null;
};

export default BackendStatus;
