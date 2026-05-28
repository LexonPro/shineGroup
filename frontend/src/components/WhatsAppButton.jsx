import { useLocation } from 'react-router-dom';

const WhatsAppButton = () => {
  const location = useLocation();

  // Common WhatsApp number for all divisions: 8176991385
  const WHATSAPP_NUMBER = '918176991385'; 

  const getWhatsAppMessage = () => {
    const path = location.pathname;
    
    if (path.includes('/education')) {
      return encodeURIComponent('Hello Shine Group of Education, I want to inquire about academic admission details.');
    } else if (path.includes('/ventures')) {
      return encodeURIComponent('Hello Shine Ventures, I want to inquire about solar panel integration details.');
    } else if (path.includes('/security')) {
      return encodeURIComponent('Hello Shine Secure Security Service, I need details about professional security operations.');
    }
    return encodeURIComponent('Hello Shine Group, I want to inquire about your corporate services.');
  };

  const getLabel = () => {
    const path = location.pathname;
    if (path.includes('/education')) return 'Education Admissions';
    if (path.includes('/ventures')) return 'Solar Ventures Chat';
    if (path.includes('/security')) return 'Secure Security Service Chat';
    return 'Chat with Shine Group';
  };

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${getWhatsAppMessage()}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center gap-2 w-12 h-12 sm:w-auto sm:h-auto p-3 sm:px-5 sm:py-3.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold rounded-full shadow-[0_8px_25px_rgba(37,211,102,0.3)] transition-all duration-300 transform hover:scale-105 active:scale-95 group font-outfit text-xs font-bold tracking-wider uppercase"
    >
      {/* Dynamic Glow Wave effect */}
      <span className="absolute -inset-1 rounded-full bg-[#25D366] opacity-25 blur-sm group-hover:opacity-45 transition duration-300 -z-10 animate-pulse"></span>
      
      {/* WhatsApp SVG Icon */}
      <svg
        className="w-5 h-5 fill-current shrink-0"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12.004 2C6.48 2 2 6.48 2 12.004c0 1.908.533 3.69 1.455 5.214L2 22l4.914-1.29A9.972 9.972 0 0 0 12.004 22c5.52 0 10-4.48 10-10.004C22.004 6.48 17.52 2 12.004 2zm.006 17.432c-1.72 0-3.324-.46-4.71-1.264l-.337-.197-2.906.762.776-2.83-.217-.346A7.954 7.954 0 0 1 4.02 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8zM15.9 13.57c-.21-.1-1.246-.615-1.44-.685-.19-.07-.33-.1-.47.1-.14.2-.54.685-.664.825-.125.14-.25.16-.46.06a5.808 5.808 0 0 1-1.71-1.056c-.66-.588-1.107-1.314-1.237-1.54-.13-.22-.014-.34.09-.44.1-.09.21-.24.316-.36.106-.12.14-.2.21-.34.07-.14.03-.26-.014-.36-.045-.1-.47-1.13-.644-1.554-.17-.412-.34-.356-.47-.362-.12-.006-.26-.006-.4-.006s-.37.052-.564.26C8.5 8.784 7.96 9.3 7.96 10.32c0 1.02.74 2 1.84 3.47 1.1 1.47 2.127 2.27 3.435 2.76.78.293 1.39.467 1.867.62.783.248 1.493.213 2.056.13.627-.093 1.246-.51 1.42-.98.173-.47.173-.873.12-.96-.05-.086-.19-.14-.4-.24z" />
      </svg>
      <span className="hidden sm:inline">{getLabel()}</span>
    </a>
  );
};

export default WhatsAppButton;
