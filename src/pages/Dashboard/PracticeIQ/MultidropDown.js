// import React, { useEffect, useState } from 'react';
// import Multiselect from 'multiselect-react-dropdown';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchProviders } from '../../../redux/operatoriesSlice/OperatoriesSlice';

// const MultidropDown = () => {
//   const [selectedProvider, setSelectedProvider] = useState([]);
//   const { providers } = useSelector((state) => state.operatoriesList);

//   const dispatch = useDispatch();

//   useEffect(() => {
//     dispatch(fetchProviders(66)); // Assuming clinicId is 66 for this example
//   }, [dispatch]);

//   // Handle "Select All" button click
//   const toggleAll = () => {
//     if (selectedProvider.length === options.length) {
//       setSelectedProvider([]); // Deselect all if already selected
//     } else {
//       setSelectedProvider(options); // Select all
//     }
//   };

//   // Ensure providerList is defined and has data
//   const options =
//     Array.isArray(providers) && providers.length > 0
//       ? providers?.map((el) => ({
//           name: el.providerName,
//           id: el.id,
//         }))
//       : [];

//   // Define the onSelect function
//   const onSelect = (selectedList, selectedItem) => {
//     setSelectedProvider(selectedList);
//   };

//   // Define the onRemove function
//   const onRemove = (selectedList, removedItem) => {
//     setSelectedProvider(selectedList);
//   };

//   return (
//     <div
//       style={{
//         width: '100%',
//         maxWidth: '300px',
//         position: 'relative',
//         zIndex: '30',
//         display: 'flex',
//         alignItems: 'center',
//       }}
//     >
//       <button
//         onClick={(e) => {
//           e.stopPropagation();
//           toggleAll();
//         }}
//         style={{
//           position: 'relative',
//           width: '120px',
//           padding: '5px 10px',
//           cursor: 'pointer',
//           border: 'none',
//           backgroundColor: '#007bff',
//           color: '#fff',
//           borderRadius: '4px',
//           outline: 'none',
//           marginTop: '-30px',
//           marginRight: '210px',
//           zIndex: '10',
//           textAlign: 'center',
//           boxSizing: 'border-box',
//         }}
//       >
//         {selectedProvider.length === options.length
//           ? 'Deselect All'
//           : 'Select All'}
//       </button>

//       <Multiselect
//         showCheckbox={true}
//         options={options}
//         selectedValues={selectedProvider}
//         onSelect={onSelect}
//         onRemove={onRemove}
//         displayValue='name'
//         style={{
//           multiselectContainer: {
//             height: '250px', // Fixed height for the dropdown container
//             overflowY: 'auto', // Enable vertical scrolling
//             overflowX: 'hidden', // Disable horizontal scrolling
//             width: '100%',
//             position: 'absolute',
//             marginLeft: '-19rem',
//           },
//           option: {
//             whiteSpace: 'nowrap', // Prevent text from wrapping
//             textOverflow: 'ellipsis', // Show ellipsis when text overflows
//             overflow: 'hidden', // Hide overflow text
//             paddingRight: '30px', // Add padding for extra elements (like icons)
//           },
//           chips: {
//             maxWidth: '100%',
//             overflow: 'hidden',
//             textOverflow: 'ellipsis',
//             whiteSpace: 'nowrap',
//           },
//           searchBox: {
//             maxWidth: '250px',
//             overflow: 'hidden',
//             textOverflow: 'ellipsis',
//             whiteSpace: 'nowrap',
//             zIndex: '20',
//           },
//         }}
//         customArrow={() => <span>&gt;</span>} // Add a custom arrow icon next to each item
//       />
//     </div>
//   );
// };

// export default MultidropDown;

import React from 'react';

// import 'antd/dist/antd.css';

import { Input } from 'antd';

import CheckboxMenu from './CheckboxMenu';

export default function App() {
  const onCheckboxChange = (selection) => {
    console.log(selection);
  };

  return (
    <div className='App'>
      <Input.Group compact>
        <CheckboxMenu />
      </Input.Group>
    </div>
  );
}
