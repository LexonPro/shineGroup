import { Link } from 'react-router-dom';
import { ArrowLeft, Shield } from 'lucide-react';

export const PrivacyPolicy = () => (
  <div className="max-w-4xl mx-auto px-6 pt-32 pb-20 min-h-[75vh] text-left">
    <div className="bg-white rounded-2xl border border-gray-100 shadow-premium p-8 sm:p-12 flex flex-col gap-6">
      <div className="flex items-center gap-2 text-brandGold text-xs font-outfit font-bold uppercase tracking-widest">
        <Shield className="w-4 h-4" /> Legal Information
      </div>
      <h1 className="font-outfit font-bold text-3xl text-brandNavy">Privacy Policy</h1>
      <p className="text-xs text-gray-400">Effective Date: {new Date().getFullYear()}</p>

      <div className="flex flex-col gap-4 text-sm text-gray-600 leading-relaxed font-light">
        <p>
          Shine Group collects only the information you voluntarily submit through our public inquiry forms
          (such as your name, phone number, email address, location, and message) for the sole purpose of
          responding to your education, ventures, or security service request.
        </p>
        <p>
          Inquiry data is accessible exclusively to authorized Shine Group administrators using encrypted
          connections and role-based access control. We do not sell, rent, or trade your personal information
          with third-party marketers.
        </p>
        <p>
          Public visitors do not require an account to browse this site or submit inquiries. Essential
          authentication cookies are set solely when an authorized administrator signs in.
        </p>
        <p>
          To request correction or deletion of a submitted inquiry, please contact us at{' '}
          <span className="font-medium text-brandNavy">shinegroupofeducation7@gmail.com</span>.
        </p>
      </div>

      <Link
        to="/"
        className="inline-flex items-center gap-2 w-fit text-xs font-outfit font-bold uppercase tracking-widest text-brandNavy hover:text-brandGold transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>
    </div>
  </div>
);

export const TermsConditions = () => (
  <div className="max-w-4xl mx-auto px-6 pt-32 pb-20 min-h-[75vh] text-left">
    <div className="bg-white rounded-2xl border border-gray-100 shadow-premium p-8 sm:p-12 flex flex-col gap-6">
      <div className="flex items-center gap-2 text-brandGold text-xs font-outfit font-bold uppercase tracking-widest">
        <Shield className="w-4 h-4" /> Legal Information
      </div>
      <h1 className="font-outfit font-bold text-3xl text-brandNavy">Terms &amp; Conditions</h1>
      <p className="text-xs text-gray-400">Effective Date: {new Date().getFullYear()}</p>

      <div className="flex flex-col gap-4 text-sm text-gray-600 leading-relaxed font-light">
        <p>
          Information presented across Shine Group of Education, Shine Ventures, and Shine Secure Security
          Service—including course listings, solar subsidy estimates, and indicative service pricing—is for
          informational purposes and subject to confirmation via official consultation.
        </p>
        <p>
          You agree to submit accurate contact information when using our inquiry forms and refrain from
          automated spam, scraping, or unauthorized attempts to access restricted systems or data.
        </p>
        <p>
          Unauthorized access, probing, or misuse of administrative endpoints is strictly prohibited and may
          result in rate-limiting, blocking, or legal action.
        </p>
      </div>

      <Link
        to="/"
        className="inline-flex items-center gap-2 w-fit text-xs font-outfit font-bold uppercase tracking-widest text-brandNavy hover:text-brandGold transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>
    </div>
  </div>
);
