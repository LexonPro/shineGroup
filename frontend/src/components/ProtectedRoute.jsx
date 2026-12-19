import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ADMIN_LOGIN_PATH } from '../utils/routes';

const DEFAULT_ALLOWED_ROLES = ['admin', 'superadmin'];

const ProtectedRoute = ({ children, allowedRoles = DEFAULT_ALLOWED_ROLES }) => {
  const { admin, isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] py-32 gap-4 bg-offWhite">
        <span className="w-10 h-10 border-4 border-brandGold border-t-transparent rounded-full animate-spin"></span>
        <span className="font-outfit text-xs text-gray-500 uppercase tracking-widest">Verifying Session...</span>
      </div>
    );
  }

  if (!isAuthenticated || !admin || !allowedRoles.includes(admin.role)) {
    return <Navigate to={ADMIN_LOGIN_PATH} replace />;
  }

  return children;
};

export default ProtectedRoute;
