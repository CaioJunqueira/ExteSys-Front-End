// RoleRoute.jsx
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import PropTypes from 'prop-types';

const RoleRoute = ({ allowedRoles }) => {
  const { role } = useSelector(state => state.auth);

  return allowedRoles.includes(role)
    ? <Outlet />
    : <Navigate to="/login" />;
};

RoleRoute.propTypes = {
  allowedRoles: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default RoleRoute;
