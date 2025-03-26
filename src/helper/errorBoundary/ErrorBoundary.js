import React, { useState } from 'react';

const FunctionalErrorBoundary = ({ children }) => {
  const [hasError, setHasError] = useState(false);
  const [errorInfo, setErrorInfo] = useState(null);

  const errorHandler = (error) => {
    // Log the error for debugging
    console.error('Error caught by FunctionalErrorBoundary:', error);
    setHasError(true);
    setErrorInfo(error);
  };

  try {
    if (hasError) {
      return (
        <div>
          <h2>Something went wrong.</h2>
          <pre>{errorInfo?.message || 'Unknown error'}</pre>
        </div>
      );
    }

    return <>{children}</>;
  } catch (error) {
    errorHandler(error);
    return null;
  }
};

export default FunctionalErrorBoundary;
