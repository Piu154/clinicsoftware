import React, { useContext, useEffect, useState } from 'react';
import { Button, Col, Form, Modal, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { fetchBookAppmtSchedular } from '../../redux/schedularSlice/schedularSlice';
import { fetchOperatories } from '../../redux/operatoriesSlice/OperatoriesSlice';
import { Context } from '../common/AppCentralisedDataStore';
import RunningLoader from '../../UI/Loader/RunningLoader';
import Skeleton from 'react-loading-skeleton';
import { getTimeSlotList } from '../../redux/timeSlotSlice/timeSlot';
import moment from 'moment';
import Calendar from 'react-calendar';
import { Ellipse } from '../../UI/Loader/Loader';
import { serverUrl } from '../../config';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import 'react-calendar/dist/Calendar.css';

const ScheduleAppmtModal = ({
  isScheduleAppmtOpen,
  setIsScheduleAppmtOpen,
  pName,
}) => {
  const dispatch = useDispatch();
  const navigation = useNavigate();
  const { inputFields } = useContext(Context);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedProvider, setSelectedProvider] = useState(0);
  const [selectedOperatory, setselectedOperatory] = useState(0);
  const [filteredTimeList, setFilteredTimeList] = useState([]);
  const [highlightedDates, setHighlightedDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState(moment().toDate());
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [comments, setComments] = useState('');
  const [show, setShow] = useState(false);
  const { operatories, isLoadingOperatories } = useSelector(
    (state) => state.operatoriesList
  );
  const { timeList, timeListLoading } = useSelector((state) => state.timeSlot);
  const { clinics } = useSelector((state) => state.clinics);
  const { practiceIQTxPatientOverview } = useSelector(
    (state) => state.practiceIQList
  );
  const { isLoadingBookAppmtSchedular } = useSelector(
    (state) => state.schedular
  );
  // console.log('selectedSlot', selectedSlot)
  useEffect(() => {
    if (isScheduleAppmtOpen) {
      dispatch(fetchOperatories(inputFields));
      checkProvider();
    }
  }, [inputFields, isScheduleAppmtOpen]);

  useEffect(() => {
    // Filter the timeList array based on the condition when the component mounts
    const initialFilteredTimeList = timeList.filter((item) => {
      const itemDate = moment(item.itemDate);
      const formattedItemDate = itemDate.format('MM-DD-YYYY');

      return moment(formattedItemDate).isSame(selectedDate, 'day');
    });

    setFilteredTimeList(initialFilteredTimeList);
  }, [timeList, selectedDate]);

  useEffect(() => {
    const uniqueDates = new Set();
    setComments('');
    // Filter the array based on unique formatted itemDate values
    const filteredArray = timeList.filter((item) => {
      const formattedItemDate = moment(item.itemDate).format('DD-MM-YYYY');
      if (!uniqueDates.has(formattedItemDate)) {
        uniqueDates.add(formattedItemDate);
        return true;
      }
      return false;
    });

    // Extract only the itemDate values from the filtered array
    const itemDates = filteredArray?.map((item) =>
      moment(item.itemDate).format('DD-MM-YYYY')
    );

    // Update the state with the filtered array
    setHighlightedDates(itemDates);
  }, [timeList]);

  const onTimeSlotSelect = (subItem) => {
    // console.log('subItem', subItem)
    setSelectedSlot(subItem.time);
    setSelectedId(subItem.slotId);
    // Additional logic for when a time slot is selected...
  };

  const checkProvider = () => {
    const matchedData = clinics?.find((item) => item.id === inputFields);
    if (matchedData) {
      return setSelectedProvider(matchedData.providerId);
    } else {
      return setSelectedProvider(0);
    }
  };

  const handleOperatorySelect = async (e) => {
    const selectedValue = e.target.value;
    if (selectedValue !== '' && selectedValue !== 0) {
      setSelectedDate(moment().toDate());
      setSelectedSlot(null);
      setSelectedId(null);
      setselectedOperatory(selectedValue);
      setShow(true);
      dispatch(
        getTimeSlotList({
          id: inputFields,
          providerId: 3,
          operatoryId: selectedValue,
        })
      );
    } else {
      setShow(false);
      setSelectedId(null);
      setSelectedSlot(null);
      setComments('');
      setSelectedDate(moment().toDate());
    }
  };

  const handleClose = () => {
    setSelectedProvider(0);
    setShow(false);
    setIsScheduleAppmtOpen(false);
    setSelectedDate(moment().toDate());
    setSelectedSlot(null);
    setselectedOperatory(0);
    setFilteredTimeList([]);
    setHighlightedDates([]);
  };

  const handleBook = () => {
    try {
      const aptInfo = {
        StartTime: selectedSlot,
        FirstName: practiceIQTxPatientOverview.firstName,
        LastName: practiceIQTxPatientOverview.lastName,
        Email: practiceIQTxPatientOverview.email,
        Gender: practiceIQTxPatientOverview.gender,
        HowHeard: comments,
        DOB: moment(new Date(practiceIQTxPatientOverview.birthdate)).format(
          'YYYY-MM-DD'
        ),
        Cellphone: practiceIQTxPatientOverview.phoneNumber,
        Zip: practiceIQTxPatientOverview.zipcode,
        City: practiceIQTxPatientOverview.city,
        Address: practiceIQTxPatientOverview.address,
        State: practiceIQTxPatientOverview.state,
        clinicId: inputFields,
        OperatoryId: selectedOperatory,
        BookingFrom: serverUrl === 'production' ? 'Online' : 'NexHealth',
      };
      // console.log('aptInfo', aptInfo)
      dispatch(fetchBookAppmtSchedular(aptInfo))
        .unwrap()
        .then((res) => {
          // console.log('resasdasdasd :>> ', res);
          if (res?.data.status?.isSuccess) {
            handleClose();
            toast.success(`${res?.data.data}`, {
              position: 'top-right',
            });
            navigation('/dashboard/scheduler', { state: selectedSlot });
          } else {
            toast.error(`${res?.data.status?.errorMessage}`, {
              position: 'top-right',
            });
          }
          // if (res.data === "Created Appointment Succesfully") {
          //    handleClose()
          //    toast.success("Appointment Created Successfully", {
          //       position: "top-right",
          //    });
          //    navigation("/dashboard/scheduler", { state: selectedSlot });
          // } else {
          //    toast.error("Appointment Booking Failed", {
          //       position: "top-right",
          //    });
          // }
        })
        .catch((error) => {
          console.error('Error:', error);
          toast.error('Appointment Booking Failed', {
            position: 'top-right',
          });
        });
    } catch (error) {
      console.log('error...', error);
    }
  };

  return (
    <>
      <Modal
        size='xl'
        show={isScheduleAppmtOpen}
        onHide={() => {
          handleClose();
        }}
        className=''
        centered
        aria-labelledby='contained-modal-title-vcenter'
        style={{ zIndex: '2001' }}
      >
        <Modal.Header closeButton>
          <Modal.Title>Schedule Appointment : {pName}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row className='mb-4 align-items-center'>
            <Col lg={3} md={3} sm={3}>
              <h5 className='mb-0'>Select Operatory</h5>
            </Col>
            <Col lg={9} md={9} sm={9}>
              {isLoadingOperatories ? (
                <Skeleton
                  count={1}
                  style={{ height: '2rem' }}
                  baseColor='#f7f7f7'
                  highlightColor='#D4D4D8'
                  width='100%'
                />
              ) : (
                <Form.Select
                  onChange={handleOperatorySelect}
                  autoFocus={true}
                  // ref={selectRef}
                >
                  <option value=''>
                    {isLoadingOperatories ? (
                      <>
                        Loading
                        <RunningLoader
                          fontSize={'1rem'}
                          width={'1.35rem'}
                        />{' '}
                      </>
                    ) : (
                      <>Select Operatory</>
                    )}
                  </option>
                  {operatories &&
                    operatories?.map((item, id) => (
                      <option
                        className='selectOptions'
                        key={id}
                        value={item.dentalOperatoryId}
                      >
                        {item.operatoryName}
                      </option>
                    ))}
                </Form.Select>
              )}
            </Col>
          </Row>
          {show && (
            <>
              <Row className='w-100 m-0'>
                <Col
                  lg={4}
                  md={6}
                  sm={12}
                  className='d-flex justify-content-between'
                >
                  <fieldset className='ne_dropdown mr-0'>
                    <h6 className=' text-center text_color'>Availability</h6>
                    <Row className='ne_dropdown_calendar'>
                      <Calendar
                        style={{ border: '1px solid red' }}
                        onChange={(e) => setSelectedDate(e)}
                        value={selectedDate}
                        tileClassName={({ date }) =>
                          highlightedDates.includes(
                            moment(date).format('DD-MM-YYYY')
                          )
                            ? 'highlight'
                            : null
                        }
                      />
                    </Row>
                  </fieldset>
                </Col>
                <Col lg={8} md={6} sm={12}>
                  <Row className='px-2'>
                    <h6 className='text-center text_color'>
                      {filteredTimeList?.length > 0
                        ? `Available Slots for ${moment(selectedDate).format(
                            'MM-DD-YYYY'
                          )}`
                        : `No Slots Available for ${moment(selectedDate).format(
                            'MM-DD-YYYY'
                          )}`}
                    </h6>
                    <Row className='px-2'>
                      {timeListLoading ? (
                        <Ellipse />
                      ) : (
                        filteredTimeList?.map((subItem, id) => {
                          return (
                            <div
                              key={id}
                              className='ne_time-slot'
                              style={{ width: '20%' }}
                            >
                              <button
                                className={`ne_time-slot_button ${
                                  selectedId === subItem.slotId
                                    ? 'selected'
                                    : ''
                                }`}
                                onClick={() => onTimeSlotSelect(subItem)}
                                style={{
                                  backgroundColor:
                                    selectedId === subItem.slotId
                                      ? '#00cbe6'
                                      : '#EDEEEE',
                                }}
                              >
                                {subItem.itemTime}
                              </button>
                            </div>
                          );
                        })
                      )}
                    </Row>
                  </Row>
                </Col>
              </Row>
              <Row>
                <Col lg={12} md={12} className='mt-3'>
                  <Form.Label>Comment</Form.Label>
                  <Form.Control
                    as='textarea'
                    rows={3} // Set the number of rows for the textarea
                    placeholder='Enter Comment here'
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                  />
                </Col>
              </Row>
            </>
          )}
        </Modal.Body>
        <Modal.Footer style={{ padding: '0.375rem 1rem' }}>
          <Button
            disabled={
              moment(selectedDate).format('MM-DD-YYYY') !==
              moment(selectedSlot).format('MM-DD-YYYY')
            }
            onClick={() => {
              handleBook();
            }}
          >
            {isLoadingBookAppmtSchedular ? (
              <>
                Booking
                <RunningLoader fontSize={'1rem'} width={'1.35rem'} />
              </>
            ) : (
              <>Book Appointment</>
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ScheduleAppmtModal;
