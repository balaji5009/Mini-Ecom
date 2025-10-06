import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center px-4">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-primary-600 mb-4">404</h1>
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">Page Not Found</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
            Sorry, the page you are looking for doesn't exist or has been moved.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="btn-primary inline-flex items-center justify-center"
          >
            <Home className="h-4 w-4 mr-2" />
            Go Home
          </Link>
          
          <button
            onClick={() => window.history.back()}
            className="btn-outline inline-flex items-center justify-center"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Go Back
          </button>
        </div>
        
        <div className="mt-12">
          <p className="text-sm text-gray-500 mb-4">Popular pages:</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/products" className="text-primary-600 hover:text-primary-700 text-sm">
              Products
            </Link>
            <Link to="/cart" className="text-primary-600 hover:text-primary-700 text-sm">
              Shopping Cart
            </Link>
            <Link to="/profile" className="text-primary-600 hover:text-primary-700 text-sm">
              My Account
            </Link>
            <Link to="/orders" className="text-primary-600 hover:text-primary-700 text-sm">
              Order History
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;