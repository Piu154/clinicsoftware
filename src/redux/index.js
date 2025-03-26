import React from 'react';
import { BiSearchAlt } from 'react-icons/bi';

const NotFound = () => {
  return (
    <div>
      <div className='d-flex m-auto justify-content-center align-items-center vh-100 w-100'>
        <div className='' style={{ width: '250px' }}>
          <div className='position-relative'>
            <img
              style={{ maxWidth: '100%', width: '100%' }}
              src='assets/page-not-found.svg'
              alt=''
            />
            <BiSearchAlt
              style={{
                position: 'absolute',
                bottom: -20,
                left: -30,
                fontSize: '8rem',
                color: '#ecebeb',
              }}
            />
          </div>
          <div className='text-center mt-2 '>
            <h1 className='font-weight-bold' style={{ fontWeight: 'bold' }}>
              Page not Found
            </h1>
            <small className='' style={{ fontWeight: 'bold', color: 'gray' }}>
              The page you are looking for doesn't exist or has been moved
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
