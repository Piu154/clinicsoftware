import React, { useCallback, useEffect, useState } from 'react';
import { Button, Col, Form, Modal, Row } from 'react-bootstrap';
import axiosInstance from '../../../../helper/axiosInstance/axiosInstance';
import { toast } from 'react-toastify';
import RunningLoader from '../../../../UI/Loader/RunningLoader';
import {
  fetchClinicFormsForClinics,
  fetchDocCategoryForClinics,
} from '../../../../redux/clinicsSlice/ClinicsSlice';
import { useDispatch, useSelector } from 'react-redux';

const AddForm = ({ newFormOpen, setNewFormOpen, clinicId }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [docData, setDocData] = useState([]);
  const { DocCategoryForClinics, isLoadingDocCategoryForClinics } = useSelector(
    (state) => state.clinics
  );
  const [validationError, setValidationError] = useState({
    formName: '',
    formUrl: '',
    docCategory: '',
  });
  const [data, setData] = useState({
    formName: '',
    formUrl: '',
    docCategory: '',
  });
  // console.log('data', data)
  useEffect(() => {
    if (newFormOpen) {
      dispatch(fetchDocCategoryForClinics(clinicId));
    }
  }, [newFormOpen, clinicId]);

  useEffect(() => {
    if (DocCategoryForClinics?.status?.isSuccess === true) {
      setDocData(DocCategoryForClinics?.data);
    } else {
      setDocData([]);
    }
  }, [DocCategoryForClinics]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setData((prevState) => ({
      ...prevState,
      [name]: value,
    }));

    if (validationError[name]) {
      setValidationError({ ...validationError, [name]: '' });
    }
  };

  const validateInputs = useCallback(() => {
    const errors = {};
    if (!data.formName.trim()) errors.formName = 'Form Name is required.';
    if (!data.formUrl.trim()) errors.formUrl = 'Form URL is required.';
    if (!data.docCategory.trim())
      errors.docCategory = 'Doc Category is required.';
    setValidationError(errors);
    return Object.keys(errors).length === 0;
  }, [data]);

  const handleAddForm = async () => {
    if (!validateInputs()) return;
    setLoading(true);
    try {
      const finalValues = {
        docId: data.docCategory,
        FormName: data.formName,
        FormUrl: data.formUrl,
      };
      // console.log('finalValues', finalValues)
      const response = await axiosInstance.post(
        `/api/Clinic/upsert-form/${clinicId}`,
        finalValues
      );
      if (response?.data?.status?.isSuccess === true) {
        toast.success(`Form Added Successfully`, { position: 'top-right' });
        setData({
          formName: '',
          formUrl: '',
          docCategory: '',
        });
        dispatch(fetchClinicFormsForClinics(clinicId));
        setNewFormOpen(false);
      } else {
        toast.error(`Failed to Add Form`, { position: 'top-right' });
      }
    } catch (error) {
      console.error('error', error);
      toast.error('An Error Occurred', { position: 'top-right' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Modal
        size='lg'
        show={newFormOpen}
        onHide={() => {
          setNewFormOpen(false);
          setData({
            formName: '',
            formUrl: '',
            docCategory: '',
          });
        }}
        className=''
        centered
        aria-labelledby='contained-modal-title-vcenter'
      >
        <Modal.Header closeButton>
          <Modal.Title className='mb-0'>Add Form</Modal.Title>
        </Modal.Header>
        <Row className='p-3'>
          <Col className='mb-3' lg={3} md={3}>
            <h5 className='mb-0'>Form Name</h5>
          </Col>
          <Col className='mb-3' lg={9} md={9}>
            <Form.Control
              type='text'
              placeholder='Form Name'
              name='formName'
              value={data.formName}
              onChange={handleInputChange}
              isInvalid={validationError.formName}
            />
            <Form.Control.Feedback type='invalid'>
              {validationError.formName}
            </Form.Control.Feedback>
          </Col>
          <Col className='mb-2' lg={3} md={3}>
            <h5 className='mb-0'>Form Url</h5>
          </Col>
          <Col className='mb-2' lg={9} md={9}>
            <Form.Control
              type='text'
              placeholder='Form Url'
              name='formUrl'
              value={data.formUrl}
              onChange={handleInputChange}
              isInvalid={validationError.formUrl}
            />
            <Form.Control.Feedback type='invalid'>
              {validationError.formUrl}
            </Form.Control.Feedback>
          </Col>
          <Col className='mb-2' lg={3} md={3}>
            <h5 className='mb-0'>Document Category</h5>
          </Col>
          <Col lg={9} md={9} sm={9}>
            <Form.Select
              name='docCategory'
              onChange={handleInputChange}
              isInvalid={validationError.docCategory}
              defaultValue=''
            >
              <option value=''>
                {isLoadingDocCategoryForClinics
                  ? 'Loading...'
                  : 'Select Doc Category'}
              </option>
              {docData?.map((item, index) => (
                <option key={index} value={item.id}>
                  {item.itemName}
                </option>
              ))}
            </Form.Select>
            <Form.Control.Feedback type='invalid'>
              {validationError.docCategory}
            </Form.Control.Feedback>
          </Col>
        </Row>
        <Modal.Footer className='d-flex justify-content-between'>
          <Button
            style={{ width: 'auto' }}
            className='ne_btn ne_btn_primary'
            onClick={() => {
              setNewFormOpen(false);
              setData({
                formName: '',
                formUrl: '',
                docCategory: '',
              });
            }}
          >
            Cancel
          </Button>
          <Button
            style={{ width: 'auto' }}
            className='ne_btn ne_btn_primary'
            onClick={() => handleAddForm()}
          >
            {loading ? (
              <>
                Adding
                <RunningLoader fontSize={'1rem'} width={'1.35rem'} />
              </>
            ) : (
              'Add'
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default AddForm;
