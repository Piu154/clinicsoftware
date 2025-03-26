import React, { useEffect, useState } from 'react';

const RunningLoader = ({ fontSize, width }) => {
   const [dots, setDots] = useState('');

   useEffect(() => {
      const interval = setInterval(() => {
         setDots((prevDots) => (prevDots.length >= 4 ? '' : prevDots + '.'));
      }, 300);

      return () => {
         clearInterval(interval);
      };
   }, []);

   return (
      <div style={{ display: "inline-block", width: `${width ? width : "2.5rem"}`, margin: "0px" }}>
         <span style={{ fontSize: `${fontSize ? fontSize : "2rem"} `, margin: "0px" }}>.{dots}</span>
      </div>
   );
};

export default RunningLoader;