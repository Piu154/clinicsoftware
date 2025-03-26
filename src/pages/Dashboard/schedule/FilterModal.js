import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import { FaCaretDown } from 'react-icons/fa';
import FilterCheckBox from './FilterCheckBox';
import { Views } from 'react-big-calendar';

const FilterModal = ({
  handleApply,
  chairsOptions,
  serviceOptions,
  providersOptions,
  statusOptions,
  HandleRest,
  fromTimeOptions,
  toTimeOptions,
  handleClose,
  resetTrigger,
  currentDate,
  selectAll,
  setSelectAll,
  onDateChange,
  view,
  open,
}) => {
  const [] = useState(true);
  const [openDropdown, setOpenDropdown] = useState(null);
  const[selectAllChar,setSelectAllChair]=useState(true);
  const[selectAllProvider,setSelectAllProvider]=useState(true);
  const[selectAllStatus,setSelectAllStatus]=useState(true);
  const[selectAllServiceCode,setSelectAllServiceCode]=useState(true);

  const popoverRef = useRef(null);

  const closeAllFilters = () => {
    setOpenDropdown(null);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        closeAllFilters();
      }
    };

    document.addEventListener('click', handleClickOutside);

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  const handleDropdownClick = (dropdownName) => {
    setOpenDropdown((prev) => (prev === dropdownName ? null : dropdownName));
  };

  const [selectedChairsItems, setSelectedChairsItems] = useState([]);
  const [selectedServiceItems, setSelectedServiceItems] = useState([]);
  const [selectedProviderItems, setSelectedProviderItems] = useState([]);
  const [selectStatusItems, setSelectedStatusItems] = useState([]);
  const [selectedFromTime, setSelectedFromTime] = useState('6:00 AM');
  const [selectedToTime, setSelectedToTime] = useState('08:00 PM');
  const [resetFlag, setResetFlag] = useState(false);
  const handleApplyClick = () => {
    handleApply(
      {
        selectedChairsItems,
        selectedServiceItems,
        selectedProviderItems,
        selectStatusItems,
        selectedFromTime,
        selectedToTime,
      },
      view
    );
    closeAllFilters();
  };

  const handleReset = () => {
    HandleRest();
    // setSelectedChairsItems([]);
    // setSelectedServiceItems([]);
    // setSelectedProviderItems([]);
    // setSelectedStatusItems([]);
    const allIds=chairsOptions?.map((item)=>item?.id);
    setSelectedChairsItems(allIds);
    setSelectAllChair(true);
   
    const provider=providersOptions?.map((item)=>item.id);
    setSelectedProviderItems(provider);
    setSelectAllProvider(true);
    
    const status = statusOptions?.map((item)=>item.id);
    setSelectedStatusItems(status);
    setSelectAllStatus(true);

    const service =serviceOptions?.map((item)=>item.id);
    setSelectedServiceItems(service);
    setSelectAllServiceCode(true);
    setSelectedFromTime('6:00 AM');
    setSelectedToTime('08:00 PM');
    setResetFlag((prev) => !prev);
     
    closeAllFilters();
  };

  useEffect(() => {
    setSelectedFromTime('6:00 AM');
    setSelectedToTime('08:00 PM');
  }, []);

  const convertTo24HourFormat = (time) => {
    const [hourMinute, period] = time.split(' ');
    let [hours, minutes] = hourMinute.split(':').map(Number);

    if (period === 'PM' && hours !== 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0;

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(
      2,
      '0'
    )}`;
  };
  // useEffect(()=>{
   
  //   if(open){
  //     console.log('hiii----22222-->')
  //     setSelectAll(true);
  //   }
  // },[])

  useEffect(() => {
    if (!open) {
      handleReset();
    }
  }, [currentDate]);

  useEffect(() => {
    setSelectedChairsItems([]);
    setSelectedServiceItems([]);
    setSelectedProviderItems([]);
    setSelectedStatusItems([]);
    setSelectedFromTime('6:00 AM');
    setSelectedToTime('08:00 PM');

    // setSelectAll(true);
    setSelectAllChair(true);
    setSelectAllProvider(true);
    setSelectAllServiceCode(true);
    setSelectAllStatus(true);
  }, [view]);

  // useEffect(() => {
  //   setSelectAll(true);
  //   setResetFlag(false);
  // }, [resetFlag]);

  useEffect(()=>{
    if( view=='day'){
     
      const allIds=chairsOptions?.map((item)=>item?.id);
     setSelectedChairsItems(allIds);
    
     const provider=providersOptions?.map((item)=>item.id);
     setSelectedProviderItems(provider);
     
     const status = statusOptions?.map((item)=>item.id);
     setSelectedStatusItems(status);

     const service =serviceOptions?.map((item)=>item.id);
     setSelectedServiceItems(service);


      // setSelectAll(true);
    }
    if( view=='month'){
     
      const allIds=chairsOptions?.map((item)=>item?.id);
     setSelectedChairsItems(allIds);
    
     const provider=providersOptions?.map((item)=>item.id);
     setSelectedProviderItems(provider);
     
     const status = statusOptions?.map((item)=>item.id);
     setSelectedStatusItems(status);

     const service =serviceOptions?.map((item)=>item.id);
     setSelectedServiceItems(service);


      // setSelectAll(true);
    }
    
   },[view])
   
  useEffect(() => {
    if (open) {
      if (view === "day") {
        setSelectAllChair(true);
        setSelectAllProvider(true);
        setSelectAllServiceCode(true);
        setSelectAllStatus(true);
     
      }
  
     
    }
  }, [ ]);
 

  return (
    <div ref={popoverRef}>
      <div className='popover_container'>
        {/* Chairs Dropdown */}
        <div
          className='drop_container'
          onClick={(e) => {
            e.stopPropagation();
            handleDropdownClick('chairs');
          }}
        >
          <p className='drop_container_title'>Operatories:</p>
          <div className='drop_container_outline'>
            <p>
            {openDropdown === 'chairs' 
        ? `${selectedChairsItems.length > 0 ? selectedChairsItems.length : ''} items selected`
        : '-Operatories-'
       }
            </p>
          </div>

          {openDropdown === 'chairs' && (
            <FilterCheckBox
              currentDate={currentDate}
              selectAll={selectAllChar}
              setSelectAll={setSelectAllChair}
              options={chairsOptions}
              setSelectedItems={setSelectedChairsItems}
              selectedItems={selectedChairsItems}
              resetTrigger={resetTrigger}
              onDateChange={onDateChange}
              view={view}
              resetFlag={resetFlag}
              open ={open}
            />
          )}
        </div>

        {/* Providers Dropdown */}
        <div
          className='drop_container'
          onClick={(e) => {
            e.stopPropagation();
            handleDropdownClick('providers');
          }}
        >
          <p className='drop_container_title'>Providers:</p>
          <div className='drop_container_outline'>
            <p>
            {openDropdown === 'providers' 
        ? `${selectedProviderItems.length > 0 ? selectedProviderItems.length : ''} items selected`
        : '-Providers-'
       }
            </p>
          </div>

          {openDropdown === 'providers' && (
            <FilterCheckBox
              currentDate={currentDate}
              selectAll={selectAllProvider}
              setSelectAll={setSelectAllProvider}
              options={providersOptions}
              setSelectedItems={setSelectedProviderItems}
              selectedItems={selectedProviderItems}
              resetTrigger={resetTrigger}
              view={view}
              open ={open}
            />
          )}
        </div>

        {/* Appointment Status Dropdown */}
        <div
          className='drop_container'
          onClick={(e) => {
            e.stopPropagation();
            handleDropdownClick('status');
          }}
        >
          <p className='drop_container_title'>Appt. Status:</p>
          <div className='drop_container_outline'>
            <p>
            {openDropdown === 'status' 
        ? `${selectStatusItems.length > 0 ? selectStatusItems.length : ''} items selected`
        : '-Appt. Status-'
       }
            </p>
          </div>

          {openDropdown === 'status' && (
            <FilterCheckBox
              currentDate={currentDate}
              selectAll={selectAllStatus}
              setSelectAll={setSelectAllStatus}
              options={statusOptions}
              setSelectedItems={setSelectedStatusItems}
              selectedItems={selectStatusItems}
              resetTrigger={resetTrigger}
              view={view}
              open ={open}
            />
          )}
        </div>

        {/* Service Codes Dropdown */}
        {/* Service Codes Dropdown */}
        <div
          className='drop_container'
          onClick={(e) => {
            e.stopPropagation();
            handleDropdownClick('service');
          }}
        >
          <p className='drop_container_title'>Service Codes:</p>
          <div className='drop_container_outline'>
            <p>
            {openDropdown === 'service' 
        ? `${selectedServiceItems.length > 0 ? selectedServiceItems.length : ''} items selected`
        : '-Service Codes-'
       }
            </p>
          </div>

          {openDropdown === 'service' && (
            <FilterCheckBox
              currentDate={currentDate}
              selectAll={selectAllServiceCode}
              setSelectAll={setSelectAllServiceCode}
              options={serviceOptions}
              setSelectedItems={setSelectedServiceItems}
              selectedItems={selectedServiceItems}
              isServiceOpen={openDropdown === 'service'}
              resetTrigger={resetTrigger}
              view={view}
              open ={open}
            />
          )}
        </div>

        {/* Time Filters */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            margin: '20px 0',
            gap: '3px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <label
              style={{
                fontWeight: 'bold',
                marginBottom: '5px',
                fontSize: '14px',
                color: '#333',
              }}
            >
              From
            </label>
            <select
              value={selectedFromTime}
              onChange={(e) => setSelectedFromTime(e.target.value)}
              style={{
                width: '100px',
                padding: '6px',
                textAlign: 'center',
                fontSize: '14px',
                borderRadius: '20px',
                border: '1px solid #ccc',
                backgroundColor: '#f9f9f9',
              }}
            >
              {fromTimeOptions.map((time) => (
                <option key={time.id} value={time.name}>
                  {time.name}
                </option>
              ))}
            </select>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <label
              style={{
                fontWeight: 'bold',
                marginBottom: '5px',
                fontSize: '14px',
                color: '#333',
              }}
            >
              To
            </label>
            <select
              value={selectedToTime}
              onChange={(e) => setSelectedToTime(e.target.value)}
              style={{
                width: '100px',
                padding: '6px',
                textAlign: 'center',
                fontSize: '14px',
                borderRadius: '20px',
                border: '1px solid #ccc',
                backgroundColor: '#f9f9f9',
              }}
            >
              {toTimeOptions.map((time) => {
                const fromTimeComparable = new Date(
                  `1970-01-01T${convertTo24HourFormat(selectedFromTime)}:00`
                );
                const timeComparable = new Date(
                  `1970-01-01T${convertTo24HourFormat(time.id)}:00`
                );

                return (
                  <option
                    key={time.id}
                    value={time.name}
                    disabled={timeComparable <= fromTimeComparable}
                  >
                    {time.name}
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        {/* Reset and Apply Buttons */}
        <div
          style={{
            display: 'flex',
            gap: '10px',
            width: '100%',
            padding: '10px 0',
            marginTop: openDropdown === 'service' ? '180px' : '10px',
          }}
        >
          <button
            style={{
              width: '100px',
              padding: '8px 16px',
              backgroundColor: '#f5f5f5',
              border: '1px solid #ccc',
              borderRadius: '20px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
            onClick={handleReset}
          >
            Reset
          </button>
          <button
            style={{
              width: '100px',
              padding: '8px 16px',
              backgroundColor: '#0d6efd',
              color: '#fff',
              border: 'none',
              borderRadius: '20px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
            onClick={handleApplyClick}
          >
            Apply
          </button>
          <button
            style={{
              width: '100px',
              padding: '8px 16px',
              backgroundColor: '#0d6efd',
              color: '#fff',
              border: 'none',
              borderRadius: '20px',
              fontWeight: 'bold',
              cursor: 'pointer',
            }}
            onClick={handleClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;