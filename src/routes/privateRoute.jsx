import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import propTypes from 'prop-types';
import Cookies from 'js-cookie';

const PrivateRoute = ({ requireAdmin, requireTeacher, requireStudent }) => {
  const { isAuthenticated, role } = useSelector((state) => state.auth);
  const token = Cookies.get('token');

  if (!isAuthenticated && !token) {
    return <Navigate to="/login" />;
  }

  if (requireAdmin && role !== 'Admin' && !token) {
    return <Navigate to="/login" />;
  }

  if (requireTeacher && role !== 'Manager' && !token) {
    return <Navigate to="/login" />;
  }

  if (requireStudent && role !== 'Participant' && !token) {
    return <Navigate to="/login" />;
  }

  return <Outlet />;
};

PrivateRoute.propTypes = {
  requireAdmin: propTypes.bool,
  requireTeacher: propTypes.bool,
  requireStudent: propTypes.bool,
};

export default PrivateRoute;
