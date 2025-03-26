import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDocCategoryForClinics } from '../../../../redux/clinicsSlice/ClinicsSlice';
import { toast } from 'react-toastify';
import axiosInstance from '../../../../helper/axiosInstance/axiosInstance';
import { Button, Col, Form, Modal, Row } from 'react-bootstrap';
import RunningLoader from '../../../../UI/Loader/RunningLoader';
import { fetchDocuments } from '../../../../redux/clinicsSlice/DocumentSlice';

const EditDocument = ({
  editDocumentOpen,
  setEditDocumentOpen,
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
    documentName: '',
    docId: '',
  });
  const [data, setData] = useState({
    id: selectedData?.id || '',
    documentName: selectedData?.formName || '',
    docId: selectedData?.docId || '',
    docName: selectedData?.docName || '',
  });
  // console.log('selectedData', selectedData, clinicId)
  useEffect(() => {
    if (selectedData) {
      setData({
        id: selectedData.id || '',
        documentName: selectedData.formName || '',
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
    if (!data.documentName.trim())
      errors.documentName = 'Document Name is required.';
    if (!data.docId) errors.docId = 'Doc Category is required.';

    setValidationError(errors);
    return Object.keys(errors).length === 0; // Return true if there are no errors
  };

  useEffect(() => {
    if (editDocumentOpen) {
      dispatch(fetchDocCategoryForClinics(clinicId));
    }
  }, [editDocumentOpen, clinicId]);

  useEffect(() => {
    if (DocCategoryForClinics?.status?.isSuccess === true) {
      setDocData(DocCategoryForClinics?.data);
    } else {
      setDocData([]);
    }
  }, [DocCategoryForClinics]);

  const handleUpdateDocument = async () => {
    if (!validateInputs()) {
      return; // Stop the document submission if validation fails
    }
    setLoading(true);
    try {
      const finalValues = {
        Id: data?.id,
        DocCategory: data?.docId,
        DocumentName: data?.documentName,
      };

      const response = await axiosInstance.post(
        `/api/clinic/upsert-document/${clinicId}`,
        finalValues
      );
      if (response?.data?.status?.isSuccess === true) {
        toast.success(`Document Updated Successfully`, {
          position: 'top-right',
        });
        dispatch(fetchDocuments(clinicId));
        setSelectedData({
          documentName: '',
          docId: '',
        });
        setEditDocumentOpen(false);
      } else {
        toast.error(`Failed to Update Document`, { position: 'top-right' });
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
        show={editDocumentOpen}
        onHide={() => {
          setSelectedData({
            id: '',
            documentName: '',
            docId: '',
            docName: '',
          });
          setValidationError({ documentName: '', docId: '' });
          setEditDocumentOpen(false);
        }}
        className=''
        centered
        aria-labelledby='contained-modal-title-vcenter'
      >
        <Modal.Header closeButton>
          <Modal.Title className='mb-0'>Update Document</Modal.Title>
        </Modal.Header>
        <Row className='p-3'>
          <Col className='mb-3' lg={3} md={3}>
            <h5 className='mb-0'>Document Name</h5>
          </Col>
          <Col className='mb-3' lg={9} md={9}>
            <Form.Control
              type='text'
              placeholder='Document Name'
              name='documentName'
              value={data.documentName}
              onChange={handleInputChange}
              isInvalid={validationError.documentName}
              disabled={true}
            />
            <Form.Control.Feedback type='invalid'>
              {validationError.documentName}
            </Form.Control.Feedback>
          </Col>
          <Col className='mb-2' lg={3} md={3}>
            <h5 className='mb-0'>Doc Category</h5>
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
                documentName: '',
                docId: '',
                docName: '',
              });
              setValidationError({ documentName: '', docId: '' });
              setEditDocumentOpen(false);
            }}
          >
            Cancel
          </Button>
          <Button
            style={{ width: 'auto' }}
            className='ne_btn ne_btn_primary'
            onClick={() => handleUpdateDocument()}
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

export default EditDocument;
