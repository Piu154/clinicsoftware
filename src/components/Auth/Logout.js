import React, { useEffect } from 'react';
import { defaultLogOut } from '../../services';
import { useNavigate } from 'react-router-dom';
const Logout = () => {
  const navigate = useNavigate();

  useEffect(() => {
    defaultLogOut();
    navigate('/login');
  });

  return <></>;
};

export default Logout;
