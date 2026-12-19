import { useEffect } from 'react';

const NoIndex = () => {
  useEffect(() => {
    let meta = document.querySelector('meta[name="robots"]');
    let created = false;
    const previousContent = meta ? meta.getAttribute('content') : null;

    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'robots');
      document.head.appendChild(meta);
      created = true;
    }

    meta.setAttribute('content', 'noindex, nofollow');

    return () => {
      if (created) {
        meta.remove();
      } else if (previousContent !== null) {
        meta.setAttribute('content', previousContent);
      }
    };
  }, []);

  return null;
};

export default NoIndex;
