import React, { useEffect, useState } from 'react';
import { Field, Formik } from 'formik';

import { Button, Col, Form, Modal, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import {
  initialValues,
  validationSchema,
} from '../../../components/models/AddAvailabilityModel';
import {
  fetchOperatories,
  fetchProviders,
} from '../../../redux/operatoriesSlice/OperatoriesSlice';
import { TimePicker } from 'antd';
import moment from 'moment';

import axiosInstance from '../../../helper/axiosInstance/axiosInstance';
import { toast } from 'react-toastify';
import { fetchClinics } from '../../../redux/clinicsSlice/ClinicsSlice';
import { fetchOrganization } from '../../../redux/OrganizationSlice/OrganizationSlice';
import { fetchAvailability } from '../../../redux/availability/AvailabilitySlice';
const AddAvailability = ({ addModal, setAddModal }) => {
  const format = 'HH:mm';
  const dispatch = useDispatch();
  const [clinicId, setClinicID] = useState({
    clinicsId: '',
  });
  const [organizationID, setOrganizationID] = useState({
    orgId: '',
  });
  const [daysError, setDaysError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [startTime, setStartTime] = useState('11:20');
  const [endTime, setEndTime] = useState('12:50');
  const [clinics, setClinics] = useState([]);
  // `${new Date().getHours()}:${new Date().getMinutes()}`
  // `${new Date().getHours() + new Date().getHours()}:${new Date().getMinutes()}`

  // const { locationList } = useSelector((state) => state.locationList);
  const { organizations } = useSelector((state) => state.organizations);
  // const { clinics } = useSelector((state) => state.clinics);
  const { operatories, providers } = useSelector(
    (state) => state.operatoriesList
  );

  const { clinicsId } = clinicId;
  const { orgId } = organizationID;
  const updateOrganizationChange = (e) => {
    setOrganizationID({ ...organizationID, [e.target.name]: e.target.value });
  };
  // console.log('orgId', orgId)
  const updateChange = (e) => {
    setClinicID({ ...clinics, [e.target.name]: e.target.value });
    if (e.target.value !== '') {
      setShowForm(true);
    } else {
      setShowForm(false);
    }
  };

  const onChange = (time, timeString) => {
    setStartTime(timeString);
  };

  const EndTimeChange = (titme, timeString) => {
    setEndTime(timeString);
  };

  const AddAvailabilitySubmit = async (values) => {
    const newValue = {
      ...values,
      OperatoryId: Number(values.OperatoryId),
      ProviderId: Number(values.ProviderId),
      ClinicID: Number(clinicId?.clinicsId),
      BeginTime: startTime,
      EndTime: endTime,
      active: true,
    };

    if (newValue.days.length === 0) {
      setDaysError('Days is required ');
    } else {
      setDaysError('');
      await axiosInstance
        .post(`/api/Availability/createavailability`, newValue)
        .then((res) => {
          toast.success(`Availability ${res.data}`, {
            position: 'top-right',
          });
          setAddModal(false);
          setShowForm(false);
          setClinicID({
            clinicsId: '',
          });
          dispatch(fetchAvailability(''));
          setOrganizationID({
            orgId: '',
          });
        })
        .catch((err) => {
          console.log('err', err);
        });
    }
  };

  const getClinics = async (orgId) => {
    await axiosInstance
      .get(`/api/Availability/get-activeclinics?Id=${orgId}`)
      .then((res) => {
        // console.log('res', res.data)
        setClinics(res.data);
      });
  };

  // console.log('orgId', orgId)

  useEffect(() => {
    if (clinicsId !== '') {
      dispatch(fetchOperatories(clinicsId));
      dispatch(fetchProviders(clinicsId));
    }
  }, [clinicId, clinicsId]);

  useEffect(() => {
    orgId !== '' && dispatch(fetchClinics(true));
    dispatch(fetchOrganization());
    if (orgId === '') {
    } else {
      getClinics(orgId);
    }
  }, [orgId]);

  const handleClose = () => {
    setClinicID({
      clinicsId: '',
    });
    setOrganizationID({
      orgId: '',
    });
    setAddModal(false);
    setShowForm(false);
  };

  // console.log("organizations", organizations);
  return (
    <>
      <Modal
        size='lg'
        show={addModal}
        onHide={handleClose}
        className=''
        aria-labelledby='contained-modal-title-vcenter'
      >
        <Modal.Header closeButton>
          <Modal.Title>Add Availability</Modal.Title>
        </Modal.Header>
        <Modal.Body className='my-1   '>
          <Row className=''>
            <Col lg={6} className=''>
              <Form.Group className='mb-3'>
                <Form.Label>Organization Name </Form.Label>
                <select
                  className='form-select appearance-none  block w-full px-3  py-1.5 text-base border-2'
                  aria-label='Default select example'
                  type='text'
                  onChange={(e) => updateOrganizationChange(e)}
                  value={orgId}
                  name='orgId'
                  required
                >
                  <option value=''>Select Organization Name</option>
                  {organizations?.map((items, index) => (
                    <option
                      className='selectOptions'
                      key={index}
                      value={items.id}
                    >
                      {items.organizationName}
                    </option>
                  ))}
                </select>
              </Form.Group>
            </Col>
            <Col lg={6} className=''>
              <Form.Group className='mb-3'>
                <Form.Label>Clinic Name</Form.Label>
                <select
                  className='form-select appearance-none  block w-full px-3  py-1.5 text-base border-2'
                  aria-label='Default select example'
                  type='text'
                  onChange={(e) => updateChange(e)}
                  value={clinicsId}
                  name='clinicsId'
                  // placeholder={orgId === "" ? 'Please Select an Organisation First' : 'Select Clinic Name'}
                  disabled={orgId === '' ? true : false}
                  required
                >
                  <option value=''>
                    {orgId === ''
                      ? 'Please Select an Organisation'
                      : 'Select Clinic Name'}
                  </option>
                  {clinics?.map((items, index) => (
                    <option
                      className='selectOptions'
                      key={index}
                      value={items.id}
                    >
                      {items.clinicName}
                    </option>
                  ))}
                </select>
              </Form.Group>
            </Col>
          </Row>
          {showForm && (
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={AddAvailabilitySubmit}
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
                            touched={touched.OrganizationName}
                            id='OperatoryId'
                            name='OperatoryId'
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.OperatoryId}
                            errors={errors.OperatoryId}
                            isInvalid={
                              touched.OperatoryId && !!errors.OperatoryId
                            }
                            isValid={touched.OperatoryId && !errors.OperatoryId}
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
                        {touched.OperatoryId && errors.OperatoryId && (
                          <small className='text-danger error_field'>
                            {errors.OperatoryId}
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
                            touched={touched.OrganizationName}
                            id='ProviderId'
                            name='ProviderId'
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.ProviderId}
                            errors={errors.ProviderId}
                            isInvalid={
                              touched.ProviderId && !!errors.ProviderId
                            }
                            isValid={touched.ProviderId && !errors.ProviderId}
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
                        {touched.ProviderId && errors.ProviderId && (
                          <small className='text-danger error_field'>
                            {errors.ProviderId}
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
                          defaultValue={moment(startTime, format)}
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
                          defaultValue={moment(endTime, format)}
                          format={format}
                        />
                      </Form.Group>
                    </Col>

                    <Col sm={12} className=' mb-2'>
                      <Form.Group className='mt-2 ' style={{ display: 'grid' }}>
                        <Form.Label>
                          Days <span className='text-danger'>*</span>
                        </Form.Label>
                        <div className='d-flex   '>
                          <div className='mr-1' style={{ display: 'grid' }}>
                            <label className='mb-1'>
                              <Field
                                type='checkbox'
                                className='mr-2'
                                name='days'
                                value='Monday'
                              />
                              Monday
                            </label>
                            <label className='my-1'>
                              <Field
                                type='checkbox'
                                className='mr-2'
                                name='days'
                                value='Tuesday'
                              />
                              Tuesday
                            </label>
                            <label className='my-1'>
                              <Field
                                type='checkbox'
                                className='mr-2'
                                name='days'
                                value='Wednesday'
                              />
                              Wednesday
                            </label>
                          </div>

                          <div className='mr-1' style={{ display: 'grid' }}>
                            <label className='my-1'>
                              <Field
                                type='checkbox'
                                className='mr-2'
                                name='days'
                                value='Thursday'
                              />
                              Thursday
                            </label>
                            <label className='my-1'>
                              <Field
                                type='checkbox'
                                className='mr-2'
                                name='days'
                                value='Friday'
                              />
                              Friday
                            </label>
                            <label className='my-1'>
                              <Field
                                type='checkbox'
                                className='mr-2'
                                name='days'
                                value='Saturday'
                              />
                              Saturday
                            </label>
                          </div>
                          <label className='my-1'>
                            <Field
                              type='checkbox'
                              className='mr-2'
                              name='days'
                              value='Sunday'
                            />
                            Sunday
                          </label>
                        </div>
                        <small className='text-danger error_field'>
                          {daysError && daysError}
                        </small>
                      </Form.Group>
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
    </>
  );
};

export default AddAvailability;
