import { Link } from "react-router-dom";
import { buttonClasses, cardClasses } from "../styles/ui.js";

function NotFound() {
  return (
    <div className={cardClasses}>
      <h2 className="font-display text-2xl text-slate-900">Page not found</h2>
      <p className="mt-2 text-sm text-slate-500">
        That route does not exist yet. Head back to your dashboard.
      </p>
      <Link to="/" className={`${buttonClasses} mt-6 inline-flex`}>
        Go to dashboard
      </Link>
    </div>
  );
}

export default NotFound;
