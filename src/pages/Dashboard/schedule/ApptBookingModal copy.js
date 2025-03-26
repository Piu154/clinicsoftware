import React, { useCallback, useContext, useEffect } from 'react';
import { Button, Col, Form, Modal, Row } from 'react-bootstrap';
import { DatePicker, Spin } from 'antd';
import { useState } from 'react';
import moment from 'moment';
import { Context } from '../../../components/common/AppCentralisedDataStore';
import { serverUrl } from '../../../config';
import {
  fetchBookAppmtSchedular,
  fetchSchedular,
} from '../../../redux/schedularSlice/schedularSlice';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import RunningLoader from '../../../UI/Loader/RunningLoader';
import { LoadingOutlined } from '@ant-design/icons';
import { fetchPatientsID } from '../../../redux/patientsSlice/PatientsSlice';
import { AutoComplete } from 'antd';

const selectOptions = [
  { value: '', title: 'Choose ' },
  { value: 'Male', title: 'Male' },
  { value: 'Female', title: 'Female' },
  { value: 'Others', title: 'Others' },
];

const HowHeard = [
  { value: '', title: 'Choose ' },
  { value: 'Call Center - Rebooking', title: 'Call Center - Rebooking' },
  { value: 'Direct Mail', title: 'Direct Mail' },
  { value: 'Employers', title: 'Employers' },
  { value: 'Facebook', title: 'Facebook' },
  { value: 'Flyers', title: 'Flyers' },
  { value: 'Friend', title: 'Friend' },
  { value: 'Friends and Family', title: 'Friends and Family' },
  { value: 'Google Search', title: 'Google Search' },
  { value: 'Instagram', title: 'Instagram' },
  { value: 'Insurance Company', title: 'Insurance Company' },
  { value: 'Internet', title: 'Internet' },
  { value: 'Online Search', title: 'Online Search' },
  { value: 'Other', title: 'Other' },
  { value: 'Outbound Phone Call', title: 'Outbound Phone Call' },
  { value: 'Referral', title: 'Referral' },
  { value: 'Relative', title: 'Relative' },
  { value: 'Tiktok', title: 'Tiktok' },
  { value: 'ValPak', title: 'ValPak' },
  { value: 'Youtube', title: 'Youtube' },
];

const endDateList = [
  { label: '05:00 AM', value: '05:00 AM' },
  { label: '05:30 AM', value: '05:30 AM' },
  { label: '06:00 AM', value: '06:00 AM' },
  { label: '06:30 AM', value: '06:30 AM' },
  { label: '07:00 AM', value: '07:00 AM' },
  { label: '07:30 AM', value: '07:30 AM' },
  { label: '08:00 AM', value: '08:00 AM' },
  { label: '08:30 AM', value: '08:30 AM' },
  { label: '09:00 AM', value: '09:00 AM' },
  { label: '09:30 AM', value: '09:30 AM' },
  { label: '10:00 AM', value: '10:00 AM' },
  { label: '10:30 AM', value: '10:30 AM' },
  { label: '11:00 AM', value: '11:00 AM' },
  { label: '11:30 AM', value: '11:30 AM' },
  { label: '12:00 PM', value: '12:00 PM' },
  { label: '12:30 PM', value: '12:30 PM' },
  { label: '01:00 PM', value: '01:00 PM' },
  { label: '01:30 PM', value: '01:30 PM' },
  { label: '02:00 PM', value: '02:00 PM' },
  { label: '02:30 PM', value: '02:30 PM' },
  { label: '03:00 PM', value: '03:00 PM' },
  { label: '03:30 PM', value: '03:30 PM' },
  { label: '04:00 PM', value: '04:00 PM' },
  { label: '04:30 PM', value: '04:30 PM' },
  { label: '05:00 PM', value: '05:00 PM' },
  { label: '05:30 PM', value: '05:30 PM' },
  { label: '06:00 PM', value: '06:00 PM' },
  { label: '06:30 PM', value: '06:30 PM' },
  { label: '07:00 PM', value: '07:00 PM' },
  { label: '07:30 PM', value: '07:30 PM' },
  { label: '08:00 PM', value: '08:00 PM' },
  { label: '08:30 PM', value: '08:30 PM' },
  { label: '09:00 PM', value: '09:00 PM' },
  { label: '09:30 PM', value: '09:30 PM' },
  { label: '10:00 PM', value: '10:30 PM' },
];

const ApptBookingModal = ({ isApptBookOpen, setIsApptBookOpen, slotInfo }) => {
  // const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dob: null,
    email: '',
    phoneNumber: '',
    city: '',
    state: '',
    address: '',
    zipCode: '',
    gender: '',
    howHeared: '',
    comments: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const { inputFields } = useContext(Context);
  const [patientSearch, setPatientSearch] = useState('');
  const { PatientsID, PatientsIDIsLoading } = useSelector(
    (state) => state.patientsList
  );
  const { isLoadingBookAppmtSchedular } = useSelector(
    (state) => state.schedular
  );
  const { operatories } = useSelector((state) => state.operatoriesList);

  const [filteredEndDateList, setFilteredEndDateList] = useState(endDateList);
  const [endTime, setEndTime] = useState('');

  const [finalEndTime, setFinalEndTime] = useState('');
  const [durations, setDuration] = useState(' ');

  function getFilteredTimes(startTime) {
    return endDateList.filter((item) => item.value > startTime);
  }
  useEffect(() => {
    if (slotInfo?.start) {
      let startTime = moment(slotInfo?.start).format('hh:mm A');
      // Find the index of the selected value
      const filteredList = getFilteredTimes(startTime);

      setFilteredEndDateList(filteredList);
      const data = getDateTimeForSelectedTime(filteredList[0].value);
      setFinalEndTime(data);
    } else {
      setFilteredEndDateList(endDateList);
    }
  }, [slotInfo?.start]);

  const validate = (values) => {
    const errors = {};
    if (!values.firstName) errors.firstName = 'First name is required';
    if (!values.lastName) errors.lastName = 'Last name is required';
    if (!values.dob) errors.dob = 'Date of Birth is required';
    if (!values.city) errors.city = 'City is required';
    if (!values.state) errors.state = 'State is required';
    if (!values.address) errors.address = 'Address is required';
    if (!values.zipCode) errors.zipCode = 'Zip Code is required';
    if (!values.gender || values.gender === '') {
      errors.gender = 'Gender is required';
    }
    // if (!values.enddate) errors.enddate = 'End date is required';
    if (!values.email) {
      errors.email = 'Email is required';
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)
    ) {
      errors.email = 'Invalid email address';
    }
    if (!values.phoneNumber) {
      errors.phoneNumber = 'Phone number is required';
    } else if (!/^\d{10}$/.test(values.phoneNumber)) {
      // This regex checks for a 10-digit number. Adjust the regex as needed.
      errors.phoneNumber =
        'Invalid Phone number. A 10-digit number is required.';
    }

    return errors;
  };

  const checkInput = () => {
    if (isApptBookOpen) {
      const operatory = operatories?.find(
        (item) => item.dentalOperatoryId === slotInfo.resourceId
      );
      return operatory ? operatory.operatoryName : '';
    }
  };

  function getDateTimeForSelectedTime(selectedTime) {
    // Get the current date
    const now = slotInfo?.start;

    // Create a mapping for AM/PM times to 24-hour format
    const timeMap = {
      am: 'AM',
      pm: 'PM',
    };

    // Extract hours, minutes, and period (AM/PM) from selectedTime
    const [time, period] = selectedTime.split(' ');
    const [hours, minutes] = time.split(':')?.map(Number);

    // Convert 12-hour format to 24-hour format
    let hours24 = hours;
    if (period === 'PM' && hours !== 12) {
      hours24 += 12;
    }
    if (period === 'AM' && hours === 12) {
      hours24 = 0;
    }

    // Set the time to the current date
    now.setHours(hours24, minutes, 0, 0);

    return now;
  }

  const handleClose = () => {
    setPatientSearch('');
    setFormData({
      firstName: '', // Ensure this matches the initial state structure
      lastName: '',
      dob: null,
      email: '',
      phoneNumber: '',
      city: '',
      state: '',
      address: '',
      zipCode: '',
      gender: '',
      howHeard: '',
      comments: '',
    });
    setEndTime('');
    setFinalEndTime('');
    // Reset form errors
    setFormErrors({});
    setIsApptBookOpen(false);
  };
  console.log('slotInfo?.start', slotInfo?.start);
  // console.log('firstName', firstName)
  const loginSubmit = async () => {
    const errors = validate(formData);
    if (Object.keys(errors).length === 0) {
      try {
        // setLoading(true);
        const aptInfo = {
          StartTime: moment(slotInfo?.start).format('YYYY-MM-DDTHH:mm:ss.SSS'),
          FirstName: formData.firstName,
          LastName: formData.lastName,
          Email: formData.email,
          Gender: formData.gender,
          EndTime: moment(finalEndTime).format('YYYY-MM-DDTHH:mm:ss.SSS'),
          Duration: durations,
          HowHeard: formData.howHeared,
          DOB: moment(new Date(formData.dob)).format('YYYY-MM-DD'),
          Cellphone: formData.phoneNumber,
          Zip: formData.zipCode,
          City: formData.city,
          Address: formData.address,
          State: formData.state,
          Comments: formData.comments,
          clinicId: inputFields,
          OperatoryId: slotInfo.resourceId,
          BookingFrom: serverUrl === 'production' ? 'Online' : 'NexHealth',
        };

        // dispatch(fetchBookAppmtSchedular(aptInfo))
        //   .unwrap()
        //   .then((res) => {
        //     if (res?.data.status?.isSuccess == true) {
        //       dispatch(
        //         fetchSchedular({
        //           inputFields,
        //           currentDate: moment(slotInfo.start).format('YYYY-MM-DD'),
        //         })
        //       );
        //       toast.success(`${res?.data?.data}`, {
        //         position: 'top-right',
        //       });
        //       setPatientSearch('');
        //       setFormData({
        //         firstName: '',
        //         lastName: '',
        //         dob: null,
        //         email: '',
        //         phoneNumber: '',
        //         city: '',
        //         state: '',
        //         address: '',
        //         zipCode: '',
        //         gender: '',
        //         howHeard: '',
        //         comments: '',
        //       });
        //       setIsApptBookOpen(false);
        //     } else {
        //       toast.error(`${res?.data.status?.errorMessage}`, {
        //         position: 'top-right',
        //       });
        //     }
        //     //chach
        //     // if (res.data === "Created Appointment Succesfully") {
        //     //    dispatch(
        //     //       fetchSchedular({
        //     //          inputFields,
        //     //          currentDate: moment(slotInfo.start).format("YYYY-MM-DD"),
        //     //       })
        //     //    );
        //     //    toast.success("Appointment Created Successfully", {
        //     //       position: "top-right",
        //     //    });
        //     //    setPatientSearch("")
        //     //    setFormData({
        //     //       firstName: "",
        //     //       lastName: "",
        //     //       dob: null,
        //     //       email: '',
        //     //       phoneNumber: '',
        //     //       city: '',
        //     //       state: '',
        //     //       address: '',
        //     //       zipCode: '',
        //     //       gender: '',
        //     //       howHeard: '',
        //     //       comments: '',
        //     //    });
        //     //    setIsApptBookOpen(false);
        //     // } else {
        //     //    toast.error("Appointment Booking Failed", {
        //     //       position: "top-right",
        //     //    });
        //     // }
        //   })
        //   .catch((error) => {
        //     console.error('Error:', error);
        //     toast.error('Appointment Booking Failed', {
        //       position: 'top-right',
        //     });
        //   });
      } catch (error) {
        console.log('error...', error);
      }
    } else {
      // Set errors
      setFormErrors(errors);
    }
  };

  const optionsPatients =
    PatientsID?.isSuccess !== false
      ? PatientsID?.map((item) => ({
          id: item?.id,
          key: item?.id,
          value: `${item?.name}`,
          email: item?.email,
          number: item?.phoneNumber,
          city: item?.city,
          state: item?.state,
          address: item?.address,
          zipCode: item?.zipcode,
          dob: item?.birthdate,
          gender: item?.gender,
        }))
      : [];

  function debounce(func, delay) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  }

  const debouncedHandleSearchPatient = useCallback(
    debounce(async (searchText) => {
      if (searchText.length >= 3 && inputFields !== 0 && inputFields !== '') {
        dispatch(
          fetchPatientsID({ inputFields: inputFields, text: searchText })
        );
      }
    }, 800),
    [inputFields]
  );

  const autoFill = (option) => {
    // console.log('option', option);
    setFormData((prevFormData) => ({
      ...prevFormData, // Spread the previous formData to maintain other fields
      firstName: option.value.split(' ')[0] || '',
      lastName: option.value.split(' ')[1] || '',
      email: option.email || '',
      gender: option.gender || '',
      city: option.city || '',
      state: option.state || '',
      zipCode: option.zipCode || '',
      address: option.address || '',
      enddate: option.enddate || '',
      phoneNumber: option.number.replace(/[\(\)\-\s]/g, '') || '',
      dob: option.dob || null,
    }));
  };

  const handleInputChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Optionally clear errors for this field when the user starts typing
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleDateChange = (date, dateString) => {
    setFormData((prev) => ({ ...prev, dob: date }));
    if (formErrors.dob) {
      // Optionally clear errors for dob when the user selects a date
      setFormErrors((prev) => ({ ...prev, dob: undefined }));
    }
  };
  const hadleEnddateChange = (e) => {
    const selectedEndTime = e.target.value;
    setEndTime(selectedEndTime);
    const data = getDateTimeForSelectedTime(selectedEndTime);

    // let startTime = moment(slotInfo?.start).format('YYYY-MM-DDTHH:mm:ss.SSS');
    // let EndTime = moment(data).format('YYYY-MM-DDTHH:mm:ss.SSS');
    // console.log('EndTime :>> ', EndTime);
    // console.log('startTime :>> ', startTime);
    setFinalEndTime(data);

    // setFormData((prev) => ({ ...prev, dob: date }));
    // if (formErrors.dob) {
    //   // Optionally clear errors for dob when the user selects a date
    //   setFormErrors((prev) => ({ ...prev, dob: undefined }));
  };

  const calculationDuration = (start, end) => {
    const startTime = moment(start);
    const endTime = moment(end);
    const duration = moment.duration(endTime.diff(startTime));
    return moment.utc(duration.asMilliseconds()).format('HH:mm:ss');
  };

  useEffect(() => {
    if (slotInfo?.start && finalEndTime) {
      const duration = calculationDuration(slotInfo.start, finalEndTime);
      setDuration(duration);
    }
  }, [slotInfo?.start, finalEndTime]);

  // asdasd(slotInfo?.start, finalEndTime) //use

  const handleClear = () => {
    setFormData({
      firstName: '',
      lastName: '',
      dob: null,
      email: '',
      phoneNumber: '',
      city: '',
      state: '',
      address: '',
      zipCode: '',
      gender: '',
      howHeard: '',
      comments: '',
    });
    setEndTime('');
    setFinalEndTime('');
  };

  return (
    <Modal
      size='lg'
      show={isApptBookOpen}
      onHide={handleClose}
      className=''
      centered
      aria-labelledby='contained-modal-title-vcenter'
    >
      <Modal.Header closeButton>
        <Modal.Title style={{ fontSize: '1.3rem' }}>
          {' '}
          Book an Appointment : {checkInput()?.replace(/!/g, '')} :{' '}
          {moment(slotInfo?.start).format('hh:mm A')}{' '}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Row className=''>
          <Col lg={6} md={12} style={{ marginBottom: '20px' }}>
            <Form.Label>
              Start Time <span className='text-danger'>*</span>
            </Form.Label>
            <Form.Control
              type='text'
              placeholder='Start Date'
              value={moment(slotInfo?.start).format('hh:mm A')}
              disabled={true}
            />
          </Col>

          <Col lg={6} md={12}>
            <Form.Label>
              End Time <span className='text-danger'>*</span>
            </Form.Label>
            <Form.Control
              as='select'
              placeholder='End Time'
              value={endTime}
              onChange={hadleEnddateChange}

              // value={formData.gender} // Ensure you have a gender field in your formData state
              // onChange={(e) => handleInputChange('gender', e.target.value)}
              // isInvalid={!!formErrors.gender}
            >
              {filteredEndDateList?.map((item, id) => (
                <option key={id} value={item.value}>
                  {item.label}
                </option>
              ))}
            </Form.Control>
          </Col>

          <Col lg={6} md={12} className='mb-3'>
            <Form.Label>
              First Name <span className='text-danger'>*</span>
            </Form.Label>
            <AutoComplete
              name='FirstName'
              options={patientSearch.length < 3 ? null : optionsPatients}
              allowClear={true}
              className={`custom-autocomplete ${
                formErrors.firstName ? 'is-invalid' : ''
              }`}
              backfill
              onSelect={(value, option) => {
                autoFill(option);
              }}
              onSearch={debouncedHandleSearchPatient}
              onChange={(value) => {
                setPatientSearch(value);
                // Update formData and reset any related errors upon changing the value
                handleInputChange('firstName', value);
                if (value === '' || value === undefined) {
                  // Checks if the input is explicitly cleared
                  handleClear(); // Call the function when the input is cleared
                }
              }}
              placeholder='First Name'
              notFoundContent={
                PatientsIDIsLoading ? (
                  <Spin indicator={<LoadingOutlined />} />
                ) : (
                  'No Data Found'
                )
              }
              autoFocus={true}
              value={formData.firstName}
              filterOption={(inputValue, option) =>
                option.value.toUpperCase().indexOf(inputValue.toUpperCase()) !==
                -1
              }
            />
            {formErrors.firstName && (
              <div className='invalid-feedback d-block'>
                {formErrors.firstName}
              </div> // Display the validation error
            )}
          </Col>
          <Col lg={6} md={12}>
            <Form.Label>
              Last Name <span className='text-danger'>*</span>
            </Form.Label>
            <Form.Control
              type='text'
              placeholder='Last Name'
              value={formData.lastName}
              onChange={(e) => handleInputChange('lastName', e.target.value)}
              isInvalid={!!formErrors.lastName}
            />
            <Form.Control.Feedback type='invalid'>
              {formErrors.lastName}
            </Form.Control.Feedback>
          </Col>
          <Col lg={6} md={12} className='mb-3'>
            <Form.Label>
              Email <span className='text-danger'>*</span>
            </Form.Label>
            <Form.Control
              type='email'
              name='email'
              placeholder='Email'
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              isInvalid={!!formErrors.email}
            />
            <Form.Control.Feedback type='invalid'>
              {formErrors.email}
            </Form.Control.Feedback>
          </Col>
          <Col lg={6} md={12} className='mb-3'>
            <Form.Label>
              Phone Number <span className='text-danger'>*</span>
            </Form.Label>
            <Form.Control
              type='text'
              placeholder='Phone Number'
              value={formData.phoneNumber}
              onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
              isInvalid={!!formErrors.phoneNumber}
            />
            <Form.Control.Feedback type='invalid'>
              {formErrors.phoneNumber}
            </Form.Control.Feedback>
          </Col>
          <Col lg={6} md={12} className='mb-3'>
            <Form.Label>
              Address <span className='text-danger'>*</span>
            </Form.Label>
            <Form.Control
              type='text'
              placeholder='Address'
              value={formData.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              isInvalid={!!formErrors.address}
            />
            <Form.Control.Feedback type='invalid'>
              {formErrors.address}
            </Form.Control.Feedback>
          </Col>
          <Col lg={6} md={12} className='mb-3'>
            <Form.Label>
              City <span className='text-danger'>*</span>
            </Form.Label>
            <Form.Control
              type='text'
              placeholder='City'
              value={formData.city}
              onChange={(e) => handleInputChange('city', e.target.value)}
              isInvalid={!!formErrors.city}
            />
            <Form.Control.Feedback type='invalid'>
              {formErrors.city}
            </Form.Control.Feedback>
          </Col>
          <Col lg={6} md={12} className='mb-3'>
            <Form.Label>
              State <span className='text-danger'>*</span>
            </Form.Label>
            <Form.Control
              type='text'
              placeholder='State'
              value={formData.state}
              onChange={(e) => handleInputChange('state', e.target.value)}
              isInvalid={!!formErrors.state}
            />
            <Form.Control.Feedback type='invalid'>
              {formErrors.state}
            </Form.Control.Feedback>
          </Col>
          <Col lg={6} md={12} className='mb-3'>
            <Form.Label>
              Zip Code <span className='text-danger'>*</span>
            </Form.Label>
            <Form.Control
              type='text'
              placeholder='Zip Code'
              value={formData.zipCode}
              onChange={(e) => handleInputChange('zipCode', e.target.value)}
              isInvalid={!!formErrors.zipCode}
            />
            <Form.Control.Feedback type='invalid'>
              {formErrors.zipCode}
            </Form.Control.Feedback>
          </Col>
          <Col lg={6} md={12} className='mb-3'>
            <Form.Label>
              Gender <span className='text-danger'>*</span>
            </Form.Label>
            <Form.Control
              as='select'
              value={formData.gender} // Ensure you have a gender field in your formData state
              onChange={(e) => handleInputChange('gender', e.target.value)}
              isInvalid={!!formErrors.gender} // Assuming you might also validate gender selection
            >
              {selectOptions?.map((option, id) => (
                <option key={id} value={option.value}>
                  {option.title}
                </option>
              ))}
            </Form.Control>
            <Form.Control.Feedback type='invalid'>
              {formErrors.gender}
            </Form.Control.Feedback>
          </Col>
          <Col lg={6} md={12} className='mb-3'>
            <Form.Label>
              Date of birth <span className='text-danger'>*</span>
            </Form.Label>
            <div>
              <DatePicker
                className={`w-100 ${formErrors.dob ? 'is-invalid' : ''}`}
                onChange={handleDateChange}
                format='MM/DD/YYYY'
                value={formData.dob ? moment(formData.dob) : null}
                allowClear={true}
              />
              {formErrors.dob && (
                <div className='invalid-feedback d-block'>{formErrors.dob}</div>
              )}
            </div>
          </Col>
          <Col lg={6} md={12} className='mb-3'>
            <Form.Label>HowHeard </Form.Label>
            <Form.Control
              as='select'
              value={formData.howHeared} // Ensure you have a howHeared field in your formData state
              onChange={(e) => handleInputChange('howHeared', e.target.value)}
              isInvalid={!!formErrors.howHeared} // Assuming you might also validate howHeared selection
            >
              {HowHeard?.map((item, id) => (
                <option key={id} value={item.value}>
                  {item.title}
                </option>
              ))}
            </Form.Control>
            {/* <Form.Control.Feedback type="invalid">
                     {formErrors.howHeared}
                  </Form.Control.Feedback> */}
          </Col>
          <Col lg={6} md={12} className='mb-3'>
            <Form.Label>Comment</Form.Label>
            <Form.Control
              as='textarea'
              rows={3} // Set the number of rows for the textarea
              placeholder='Enter Comment here'
              value={formData.comments} // Assuming 'comments' is the state you're modifying
              onChange={(e) => handleInputChange('comments', e.target.value)}
              isInvalid={!!formErrors.comments} // Assuming you have a validation mechanism for 'comments'
            />
            {/* <Form.Control.Feedback type="invalid">
                     {formErrors.comments}
                  </Form.Control.Feedback> */}
          </Col>
        </Row>
        <Row className='d-flex justify-content-center align-items-center mt-3'>
          <Button
            onClick={() => loginSubmit()}
            className='ne_btn w-50 ne_btn_primary'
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
        </Row>
      </Modal.Body>
    </Modal>
  );
};

export default ApptBookingModal;
