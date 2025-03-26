import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchClinicFormsForClinics,
  fetchDocCategoryForClinics,
} from '../../../../redux/clinicsSlice/ClinicsSlice';
import { toast } from 'react-toastify';
import axiosInstance from '../../../../helper/axiosInstance/axiosInstance';
import { Button, Col, Form, Modal, Row } from 'react-bootstrap';
import RunningLoader from '../../../../UI/Loader/RunningLoader';

const EditForm = ({
  editFormOpen,
  setEditFormOpen,
  clinicId,
  selectedData,
  setSelectedData,
}) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [docData, setDocData] = useState([]);
  const { DocCategoryForClinics, isLoadingDocCategoryForClinics } = useSelector(
    (state) => state.clinics
  );
  const [validationError, setValidationError] = useState({
    formName: '',
    formUrl: '',
    docId: '',
  });
  const [data, setData] = useState({
    id: selectedData?.id || '',
    formName: selectedData?.formName || '',
    formUrl: selectedData?.formUrl || '',
    docId: selectedData?.docId || '',
    docName: selectedData?.docName || '',
  });
  // console.log('selectedData', selectedData)
  useEffect(() => {
    if (selectedData) {
      setData({
        id: selectedData.id || '',
        formName: selectedData.formName || '',
        formUrl: selectedData.formUrl || '',
        docId: selectedData.docId || '',
        docName: selectedData.docName || '',
      });
    }
  }, [selectedData]);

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

  const validateInputs = () => {
    const errors = {};
    if (!data.formName.trim()) errors.formName = 'Form Name is required.';
    if (!data.formUrl.trim()) errors.formUrl = 'Form URL is required.';
    if (!data.docId) errors.docId = 'Doc Category is required.';

    setValidationError(errors);
    return Object.keys(errors).length === 0; // Return true if there are no errors
  };

  useEffect(() => {
    if (editFormOpen) {
      dispatch(fetchDocCategoryForClinics(clinicId));
    }
  }, [editFormOpen, clinicId]);

  useEffect(() => {
    if (DocCategoryForClinics?.status?.isSuccess === true) {
      setDocData(DocCategoryForClinics?.data);
    } else {
      setDocData([]);
    }
  }, [DocCategoryForClinics]);

  const handleAddForm = async () => {
    if (!validateInputs()) {
      return; // Stop the form submission if validation fails
    }
    setLoading(true);
    try {
      const finalValues = {
        Id: data?.id,
        docId: data?.docId,
        FormName: data?.formName,
        FormUrl: data?.formUrl,
      };

      const response = await axiosInstance.post(
        `/api/Clinic/upsert-form/${clinicId}`,
        finalValues
      );
      if (response?.data?.status?.isSuccess === true) {
        toast.success(`Form Updated Successfully`, { position: 'top-right' });
        dispatch(fetchClinicFormsForClinics(clinicId));
        setSelectedData({
          formName: '',
          formUrl: '',
          docId: '',
        });
        setEditFormOpen(false);
      } else {
        toast.error(`Failed to Update Form`, { position: 'top-right' });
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
        show={editFormOpen}
        onHide={() => {
          setSelectedData({
            id: '',
            formName: '',
            formUrl: '',
            docId: '',
            docName: '',
          });
          setValidationError({ formName: '', formUrl: '', docId: '' });
          setEditFormOpen(false);
        }}
        className=''
        centered
        aria-labelledby='contained-modal-title-vcenter'
      >
        <Modal.Header closeButton>
          <Modal.Title className='mb-0'>Update Form</Modal.Title>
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
              name='docId'
              value={data.docId || ''} // Ensure selected ID is used as the value
              onChange={(e) => {
                const selectedDocId = e.target.value;
                const selectedDoc = docData.find(
                  (doc) => doc.id === selectedDocId
                );
                setData((prev) => ({
                  ...prev,
                  docId: selectedDocId,
                  docName: selectedDoc ? selectedDoc.itemName : '',
                }));
              }}
              isInvalid={!!validationError.docId}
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
              {validationError.docId}
            </Form.Control.Feedback>
          </Col>
        </Row>
        <Modal.Footer className='d-flex justify-content-between'>
          <Button
            style={{ width: 'auto' }}
            className='ne_btn ne_btn_primary'
            onClick={() => {
              setSelectedData({
                id: '',
                formName: '',
                formUrl: '',
                docId: '',
                docName: '',
              });
              setValidationError({ formName: '', formUrl: '', docId: '' });
              setEditFormOpen(false);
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
                Saving
                <RunningLoader fontSize={'1rem'} width={'1.35rem'} />
              </>
            ) : (
              'Save'
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default EditForm;
