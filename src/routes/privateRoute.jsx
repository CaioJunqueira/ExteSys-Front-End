import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Cookies from 'js-cookie';

const PrivateRoute = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const token = Cookies.get('token');

  if (!isAuthenticated && !token) {
    return <Navigate to="/login" />;
  }


  return <Outlet />;
};

export default PrivateRoute;
