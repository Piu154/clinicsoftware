import React, { useState } from 'react';
import { Button, Col, Form, Modal, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import axiosInstance from '../../../../helper/axiosInstance/axiosInstance';
import RunningLoader from '../../../../UI/Loader/RunningLoader';
import { fetchCustomDashboard } from '../../../../redux/CustomDashboardSlice/CustomDashSlice';

const DashboardModal = ({ newDashboardModal, setNewDashboardModal }) => {
  const dispatch = useDispatch();
  const [dashboardName, setDashboardName] = useState(''); // For storing dashboard name
  const [selectedUser, setSelectedUser] = useState(''); // For storing selected user
  const [validationError, setValidationError] = useState({
    name: false,
    user: false,
  }); // For validation state
  const [loadingCreate, setLoadingCreate] = useState(false);
  const { users } = useSelector((state) => state.usersList);
  const { userName } = useSelector((state) => state.OtpSlices);

  const handleClose = () => {
    setNewDashboardModal(false);
  };

  // Validate input fields
  const validateInputs = () => {
    let errors = { name: !dashboardName };
    // Check if the current user is a Super Admin and then validate the selectedUser
    if (
      userName[
        'http://schemas.microsoft.com/ws/2008/06/identity/claims/role'
      ] === 'Super Admin'
    ) {
      errors = { ...errors, user: !selectedUser };
    }
    setValidationError(errors);
    return Object.values(errors).every((error) => error === false); // Return true if there are no errors
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (validateInputs()) {
      setLoadingCreate(true);
      // setNewDashboardModal(false); // Close modal on successful validation and submission
      try {
        const finalValues = {
          Name: dashboardName,
          UID: selectedUser,
          // ClinicId: inputFields,
        };
        // console.log('finalValues', finalValues)
        const response = await axiosInstance.post(
          '/api/dashboard/upsert-dashboard',
          finalValues
        );
        if (response?.status === 200) {
          toast.success('Dashboard Created Succesfully', {
            position: 'top-right',
          });
          setDashboardName('');
          setSelectedUser('');
          dispatch(fetchCustomDashboard());
          setNewDashboardModal(false);
          setLoadingCreate(false);
        } else {
          toast.error('Dashboard Create Failed', {
            position: 'top-right',
          });
          setLoadingCreate(false);
        }
      } catch (error) {
        console.log('error', error);
        // Handle validation errors or other errors
        setLoadingCreate(false);
        toast.error('An Error Occured', {
          position: 'top-right',
        });
      }
    }
  };

  return (
    <>
      <Modal
        size='lg'
        show={newDashboardModal}
        onHide={handleClose}
        centered
        aria-labelledby='contained-modal-title-vcenter'
      >
        <Modal.Header closeButton>
          <Modal.Title>New Dashboard</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Row className='mb-2 align-items-center'>
            <Col lg={3} md={3} sm={3}>
              New Dashboard Name
            </Col>
            <Col lg={9} md={9} sm={9}>
              <Form.Control
                type='text'
                placeholder='New Dashboard Name'
                value={dashboardName}
                onChange={(e) => setDashboardName(e.target.value)}
                isInvalid={validationError.name}
                autoFocus
              />
              {validationError.name && (
                <Form.Control.Feedback type='invalid'>
                  Please enter a dashboard name.
                </Form.Control.Feedback>
              )}
            </Col>
          </Row>
          {userName[
            'http://schemas.microsoft.com/ws/2008/06/identity/claims/role'
          ] === 'Super Admin' && (
            <Row className='mb-2 align-items-center'>
              <Col lg={3} md={3} sm={3}>
                Select User
              </Col>
              <Col lg={9} md={9} sm={9}>
                <Form.Select
                  aria-label='Default select example'
                  value={selectedUser}
                  onChange={(e) => setSelectedUser(e.target.value)}
                  isInvalid={validationError.user}
                >
                  <option value=''>Select User</option>
                  {users?.map((user, index) => (
                    <option
                      className='selectOptions'
                      key={user.id}
                      value={user.id}
                    >
                      {user.firstName + ' ' + user.lastName}
                    </option>
                  ))}
                </Form.Select>
                {validationError.user && (
                  <div style={{ color: 'red', marginTop: '0.5rem' }}>
                    Please select a user.
                  </div>
                )}
              </Col>
            </Row>
          )}
        </Modal.Body>
        <Modal.Footer className='d-flex justify-content-between'>
          <Button className='' onClick={() => setNewDashboardModal(false)}>
            Cancel
          </Button>
          <Button variant='primary' onClick={handleSubmit}>
            {loadingCreate ? (
              <>
                Creating <RunningLoader fontSize={'1rem'} width={'1.35rem'} />
              </>
            ) : (
              'Create'
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default DashboardModal;
