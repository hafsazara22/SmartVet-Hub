import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6">
      <div className="text-center">

        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
          SmartVet Hub
        </p>

        <h1 className="mt-4 text-8xl font-bold text-blue-700">
          404
        </h1>

        <h2 className="mt-4 text-3xl font-bold text-gray-800">
          Page Not Found
        </h2>

        <p className="mt-3 text-gray-600">
          Sorry, the page you're looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="mt-7 inline-block rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
        >
          Back to Home
        </Link>

      </div>
    </div>
  );
}

export default NotFound;