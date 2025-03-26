import React, { useContext, useEffect, useRef, useState } from 'react';
import { Button, Col, Form, Modal, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchCustomDashboardData,
  fetchKPIs,
} from '../../../../redux/CustomDashboardSlice/CustomDashSlice';
import RunningLoader from '../../../../UI/Loader/RunningLoader';
import axiosInstance from '../../../../helper/axiosInstance/axiosInstance';
import { Context } from '../../../../components/common/AppCentralisedDataStore';
import { toast } from 'react-toastify';
import Skeleton from 'react-loading-skeleton';
import Multiselect from 'multiselect-react-dropdown';
import { color } from 'highcharts';

const AddKPI = ({ openKPI, setOpenKPI }) => {
  const dispatch = useDispatch();
  const selectRef = useRef(null);
  const [selectedItem, setSelectedItem] = useState([]);
  const [loadingSave, setLoadingSave] = useState(false);
  const { startDate, endDate, inputFields, selectedCustomDashboard } =
    useContext(Context);
  const { kpi, isLoadingKPI } = useSelector(
    (state) => state.CustomDashboardSlice
  );
  console.log("kpi", kpi);

  useEffect(() => {
    {
      openKPI &&
        dispatch(
          fetchKPIs({
            dashID: selectedCustomDashboard.id,
            clinicID: inputFields,
          })
        );
    }
  }, [openKPI, selectedCustomDashboard.id, inputFields]);

  useEffect(() => {
    if (openKPI && !isLoadingKPI && selectRef.current) {
      selectRef.current.focus();
    }
  }, [openKPI, isLoadingKPI]);
  useEffect(() => {
    if (openKPI) {
      setSelectedItem([]);  
    }
  }, [openKPI]);  
  

  // const handleSelect = async (e) => {
  //   // Retrieve the selected item using the index from the option's value
  //   const selectedItemIndex = e.target.value;
  //   const selectedItem = kpi?.data[selectedItemIndex];

  //   // Set the selected item object in the state
  //   setSelectedItem(selectedItem);
  // };
// console.log("selectedItem",selectedItem);
  const handleSave = async () => {
    // console.log("--------------");
    setLoadingSave(true);
    try {
      const finalValues = {
        KPIId: selectedItem?.map((item)=>item?.id),
        DashboardId: selectedCustomDashboard.id,
        ClinicId: inputFields,
      };

      const response = await axiosInstance.post(
        `/api/dashboard/upsert-dashboardkpis`,
        finalValues
      );
    

      if (response?.request?.status===200) {
        // console.log("------------")
        dispatch(
          fetchCustomDashboardData({
            dashID: selectedCustomDashboard.id,
            clinicID: inputFields,
            startDate: startDate,
            endDate: endDate,
          })
        );
        toast.success('KPI Added Succesfully', {
          position: 'top-right',
        });
        setLoadingSave(false);
        setOpenKPI(false);
      } else {
        toast.success('An Error Occured', {
          position: 'top-right',
        });
        setLoadingSave(false);
        //   setLoadingCreate(false)
      }
    } catch (error) {
      console.log('error', error);
      toast.success('An Error Occured', {
        position: 'top-right',
      });
      setLoadingSave(false);
    }
  };

  return (
    <>
      <Modal
        size='lg'
        show={openKPI}
        onHide={() => setOpenKPI(false)}
        centered
        aria-labelledby='contained-modal-title-vcenter'
      >
        <Modal.Header closeButton>
          <Modal.Title>KPI</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row className='mb-2 align-items-center'>
            <Col lg={3} md={3} sm={3}>
              <h5 className='mb-0'>Select KPI</h5>
            </Col>
            <Col lg={9} md={9} sm={9}>
              {isLoadingKPI ? (
                <Skeleton
                  count={1}
                  style={{ height: '2rem' }}
                  baseColor='#f7f7f7'
                  highlightColor='#D4D4D8'
                  width='100%'
                />
              ) : (


                // <Form.Select
                //   onChange={handleSelect}
                //   autoFocus={true}
                //   // ref={selectRef}
                // >
                //   <option value=''>
                //     {isLoadingKPI ? (
                //       <>
                //         Loading
                //         <RunningLoader
                //           fontSize={'1rem'}
                //           width={'1.35rem'}
                //         />{' '}
                //       </>
                //     ) : (
                //       <>Select KPI</>
                //     )}
                //   </option>
                //   {kpi?.data?.map((item, id) => (
                //     <option className='selectOptions' key={id} value={id}>
                //       {item.name}
                //     </option>
                //   ))}
                // </Form.Select>
                <Multiselect
                  options={kpi?.data}
                  displayValue="name"
                  selectedValues={selectedItem}
                  placeholder="Select KPI"
                  loading={isLoadingKPI}
                  onSelect={(selectedList) => setSelectedItem(selectedList)}
                  onRemove={(selectedList) => setSelectedItem(selectedList)}
                  avoidHighlightFirstOption={true}
                 
                />

              )}
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant='primary' onClick={handleSave}>
            {loadingSave ? (
              <>
                Saving <RunningLoader fontSize={'1rem'} width={'1.35rem'} />
              </>
            ) : (
              <>Save</>
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default AddKPI;
