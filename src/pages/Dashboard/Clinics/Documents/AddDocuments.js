import React, { useCallback, useEffect, useState } from 'react';
import { Button, Col, Form, Modal, Row } from 'react-bootstrap';
import axiosInstance from '../../../../helper/axiosInstance/axiosInstance';
import { toast } from 'react-toastify';
import RunningLoader from '../../../../UI/Loader/RunningLoader';
import { fetchDocCategoryForClinics } from '../../../../redux/clinicsSlice/ClinicsSlice';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDocuments } from '../../../../redux/clinicsSlice/DocumentSlice';

const AddDocuments = ({ newDocumentOpen, setNewDocumentOpen, clinicId }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [docData, setDocData] = useState([]);
  const { DocCategoryForClinics, isLoadingDocCategoryForClinics } = useSelector(
    (state) => state.clinics
  );
  const [validationError, setValidationError] = useState({
    document: '',
    docCategory: '',
  });
  const [data, setData] = useState({
    document: '',
    docCategory: '',
  });
  // console.log('data', data)
  useEffect(() => {
    if (newDocumentOpen) {
      dispatch(fetchDocCategoryForClinics(clinicId));
    }
  }, [newDocumentOpen, clinicId]);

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
    if (!data.document.trim()) errors.document = 'Document Name is required.';
    if (!data.docCategory.trim())
      errors.docCategory = 'Doc Category is required.';
    setValidationError(errors);
    return Object.keys(errors).length === 0;
  }, [data]);

  const handleAddDocuments = async () => {
    if (!validateInputs()) return;
    setLoading(true);
    try {
      const finalValues = {
        DocCategory: Number(data.docCategory),
        DocumentName: data.document,
      };
      // console.log('finalValues', finalValues)
      const response = await axiosInstance.post(
        `/api/clinic/upsert-document/${clinicId}`,
        finalValues
      );
      if (response?.data?.status?.isSuccess === true) {
        toast.success(`Document Added Successfully`, { position: 'top-right' });
        setData({
          document: '',
          docCategory: '',
        });
        dispatch(fetchDocuments(clinicId));
        setNewDocumentOpen(false);
      } else {
        toast.error(`Failed to Add Document`, { position: 'top-right' });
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
        show={newDocumentOpen}
        onHide={() => {
          setNewDocumentOpen(false);
          setData({
            document: '',
            docCategory: '',
          });
        }}
        className=''
        centered
        aria-labelledby='contained-modal-title-vcenter'
      >
        <Modal.Header closeButton>
          <Modal.Title className='mb-0'>Add Document</Modal.Title>
        </Modal.Header>
        <Row className='p-3'>
          <Col className='mb-3' lg={3} md={3}>
            <h5 className='mb-0'>Document Name</h5>
          </Col>
          <Col className='mb-3' lg={9} md={9}>
            <Form.Control
              type='text'
              placeholder='Document Name'
              name='document'
              value={data.document}
              onChange={handleInputChange}
              isInvalid={validationError.document}
            />
            <Form.Control.Feedback type='invalid'>
              {validationError.document}
            </Form.Control.Feedback>
          </Col>
          <Col className='mb-2' lg={3} md={3}>
            <h5 className='mb-0'>Doc Category</h5>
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
              setNewDocumentOpen(false);
              setData({
                document: '',
                docCategory: '',
              });
            }}
          >
            Cancel
          </Button>
          <Button
            style={{ width: 'auto' }}
            className='ne_btn ne_btn_primary'
            onClick={() => handleAddDocuments()}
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

export default AddDocuments;
