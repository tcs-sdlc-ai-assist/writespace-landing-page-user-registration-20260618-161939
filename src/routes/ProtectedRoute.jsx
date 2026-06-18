import React from 'react';
import PropTypes from 'prop-types';
import { Navigate, useLocation } from 'react-router-dom';
import { isAuthenticated } from '../utils/auth';

/**
 * ProtectedRoute
 * Route guard to prevent guest access to protected content.
 * If user is not authenticated, redirects to landing page.
 *
 * @param {object} props
 * @param {React.ReactNode} props.children - Protected content to render if authenticated
 */
const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const authed = isAuthenticated();

  if (!authed) {
    // Redirect guest users to landing page, preserving attempted location for possible future use
    return <Navigate to="/" replace state={{ from: location }} />;
  }

  return children;
};

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ProtectedRoute;