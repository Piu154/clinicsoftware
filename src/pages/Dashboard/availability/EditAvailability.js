import React, { useEffect, useState } from 'react';
import { Checkbox, TimePicker } from 'antd';
import { Formik } from 'formik';
import moment from 'moment';
import { Button, Col, Form, Modal, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchOperatories,
  fetchProviders,
} from '../../../redux/operatoriesSlice/OperatoriesSlice';
import { validationSchema } from '../../../components/models/EditAvailabilityModel';
import axiosInstance from '../../../helper/axiosInstance/axiosInstance';
import { fetchAvailability } from '../../../redux/availability/AvailabilitySlice';
import { toast } from 'react-toastify';

const EditAvailability = ({ modify, showEditModal, setShowEditModal }) => {
  const format = 'HH:mm';
  const dispatch = useDispatch();
  // const [clinicId, setClinicID] = useState({
  //   clinicsId: "",
  // });
  // const [organizationID, setOrganizationID] = useState({
  //   orgId: "",
  // });
  const [daysError, setDaysError] = useState(null);
  const [showForm, setShowForm] = useState(true);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [SelectDays, setSelectDays] = useState([
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ]);
  // const [pastDays, setPastDayes] = useState([]);
  const [checkedValue, setCheckedValue] = useState([]);
  const { operatories, providers } = useSelector(
    (state) => state.operatoriesList
  );

  const onChange = (time, timeString) => {
    setStartTime(timeString);
  };

  const EndTimeChange = (titme, timeString) => {
    setEndTime(timeString);
  };

  const checkboxChange = (checkedValues) => {
    setCheckedValue([...checkedValues]);
  };

  const EditAvailabilitySubmit = async (values) => {
    const newValues = {
      ClinicID: values.clinicId,
      ProviderId: values.providerId,
      OperatoryId: values.operatoryId,
      BeginTime: startTime,
      EndTime: endTime,
      active: values.active,
      NexHealthAvailabilityId: values.nexHealthAvailabilityId,
      days: [...checkedValue],
      CreatedOn: values.createdOn,
      CreatedBy: values.createdBy,
    };

    if (newValues.days.length === 0) {
      setDaysError('Days is required ');
    } else {
      setDaysError('');
      await axiosInstance
        .post(`api/Availability/edit-availability`, newValues)
        .then((res) => {
          toast.success(`Availability Edit Successfully`, {
            position: 'top-right',
          });
          setShowEditModal(false);
          setCheckedValue('');
          // setClinicID({
          //   clinicsId: "",
          // });
          dispatch(fetchAvailability(''));
          // setOrganizationID({
          //   orgId: "",
          // });
          // if (res.data.status.isSuccess === false) {
          //   toast.error(`Something is wrong`, {
          //     position: "top-right",
          //   });
          // }
        })
        .catch((err) => {});
    }
  };

  useEffect(() => {
    if (modify?.clinicId !== undefined) {
      dispatch(fetchOperatories(modify?.clinicId));
      dispatch(fetchProviders(modify?.clinicId));
    }
    setStartTime(modify?.beginTime);
    setEndTime(modify?.endTime);
    const pastDays = modify?.days?.split(',');
    setCheckedValue(pastDays);
  }, [modify]);

  const options =
    SelectDays &&
    SelectDays?.map((item) => ({
      label: item,
      value: item,
    }));

  const handleClose = () => {
    setShowEditModal(false);
  };
  return (
    <div>
      <Modal
        size='lg'
        show={showEditModal}
        onHide={handleClose}
        className=''
        aria-labelledby='contained-modal-title-vcenter'
      >
        <Modal.Header closeButton>
          <Modal.Title>Edit Availability</Modal.Title>
        </Modal.Header>
        <Modal.Body className='my-1   '>
          <Row className=''></Row>
          {showForm && (
            <Formik
              initialValues={modify}
              validationSchema={validationSchema}
              onSubmit={EditAvailabilitySubmit}
            >
              {({
                values,
                errors,
                touched,
                handleChange,
                handleBlur,
                handleSubmit,
              }) => (
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col lg={6}>
                      <Form.Group className='mt-1 mb-3  w-100'>
                        <Form.Label htmlFor='OrganizationName' className=''>
                          Operatory Name <span className='text-danger'>*</span>
                        </Form.Label>
                        <div className='position-relative  w-100'>
                          <Form.Select
                            disabled
                            // touched={touched.OrganizationName}
                            id='operatoryId'
                            name='operatoryId'
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.operatoryId}
                            errors={errors.operatoryId}
                            isInvalid={
                              touched.operatoryId && !!errors.operatoryId
                            }
                            isValid={touched.operatoryId && !errors.operatoryId}
                          >
                            <option value=''>Select Operatory Name</option>
                            {operatories &&
                              operatories?.map((items, index) => (
                                <option
                                  className='selectOptions'
                                  key={index}
                                  value={items.operatoryId}
                                >
                                  {items.operatoryName}
                                </option>
                              ))}
                          </Form.Select>
                        </div>
                        {touched.operatoryId && errors.operatoryId && (
                          <small className='text-danger error_field'>
                            {errors.operatoryId}
                          </small>
                        )}
                      </Form.Group>
                    </Col>
                    <Col lg={6}>
                      <Form.Group className='mt-1 mb-3  w-100'>
                        <Form.Label htmlFor='OrganizationName' className=''>
                          Provider Name <span className='text-danger'>*</span>
                        </Form.Label>
                        <div className='position-relative  w-100'>
                          <Form.Select
                            disabled
                            // touched={touched.providerId}
                            id='providerId'
                            name='providerId'
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.providerId}
                            errors={errors.providerId}
                            isInvalid={
                              touched.providerId && !!errors.providerId
                            }
                            isValid={touched.providerId && !errors.providerId}
                          >
                            <option value=''>Select Provider Name</option>
                            {providers &&
                              providers?.map((items, index) => (
                                <option
                                  className='selectOptions'
                                  key={index}
                                  value={items.providerId}
                                >
                                  {items.providerName}
                                </option>
                              ))}
                          </Form.Select>
                        </div>
                        {touched.providerId && errors.providerId && (
                          <small className='text-danger error_field'>
                            {errors.providerId}
                          </small>
                        )}
                      </Form.Group>
                    </Col>
                    <Col sm={6}>
                      <Form.Group>
                        <Form.Label>
                          Begin Time <span className='text-danger'>*</span>
                        </Form.Label>
                        <br />
                        <TimePicker
                          onChange={onChange}
                          minuteStep={5}
                          defaultValue={moment(modify.beginTime, format)}
                          format={format}
                        />
                      </Form.Group>
                    </Col>
                    <Col sm={6}>
                      <Form.Group>
                        <Form.Label>
                          End Time <span className='text-danger'>*</span>
                        </Form.Label>
                        <br />
                        <TimePicker
                          onChange={EndTimeChange}
                          minuteStep={5}
                          defaultValue={moment(modify?.endTime, format)}
                          format={format}
                        />
                      </Form.Group>
                    </Col>

                    <Col sm={12} className=' my-3'>
                      <div>
                        {/* <Checkbox.Group
                          options={options}
                          defaultValue={modify?.days?.split(",")}
                          onChange={checkboxChange}
                        /> */}
                        <Checkbox.Group
                          defaultValue={modify?.days?.split(',')}
                          style={{
                            width: '100%',
                          }}
                          onChange={checkboxChange}
                        >
                          <Row>
                            <Form.Label>Days </Form.Label>
                            <Col
                              sm={2}
                              className=' '
                              style={{ display: 'grid' }}
                            >
                              <Checkbox value='Monday'>Monday</Checkbox>
                              <Checkbox value='Tuesday'>Tuesday</Checkbox>
                              <Checkbox value='Wednesday'>Wednesday</Checkbox>
                            </Col>
                            <Col sm={2} style={{ display: 'grid' }}>
                              <Checkbox value='Thursday'>Thursday</Checkbox>
                              <Checkbox value='Friday'>Friday</Checkbox>
                              <Checkbox value='Saturday'>Saturday</Checkbox>
                            </Col>
                            <Col sm={2} style={{ display: 'grid' }}>
                              <Checkbox value='Sunday'>Sunday</Checkbox>
                            </Col>
                          </Row>
                          <small className='text-danger error_field'>
                            {daysError && daysError}
                          </small>
                        </Checkbox.Group>
                      </div>
                    </Col>
                  </Row>
                  <Row className='justify-content-center'>
                    <Col lg={6}>
                      <Button
                        type='submit'
                        className='ne_btn w-100 ne_btn_primary d-flex justify-content-center align-items-center'
                      >
                        Submit
                      </Button>
                    </Col>
                  </Row>
                </Form>
              )}
            </Formik>
          )}
        </Modal.Body>
        {/* <Modal.Footer>

    </Modal.Footer> */}
      </Modal>
    </div>
  );
};

export default EditAvailability;
