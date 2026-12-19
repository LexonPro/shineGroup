import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center px-6 pt-28 pb-16 bg-offWhite text-center gap-6">
      <span className="font-outfit text-xs font-bold text-brandGold uppercase tracking-widest">
        Error 404
      </span>
      <h1 className="font-outfit font-extrabold text-4xl sm:text-5xl text-brandNavy">
        Page Not Found
      </h1>
      <p className="text-gray-500 text-sm max-w-md font-light">
        The page you requested does not exist or may have been moved.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brandNavy text-white hover:text-brandGold text-xs font-outfit font-bold uppercase tracking-widest transition duration-300"
      >
        <ArrowLeft className="w-4 h-4" />
        Return Home
      </Link>
    </div>
  );
};

export default NotFound;
