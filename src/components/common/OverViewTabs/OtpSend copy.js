import React, { useState } from 'react';
import { Button, Modal, InputGroup, Form } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { OtpInput } from 'reactjs-otp-input';
import {
  fetchResetPassword,
  fetchSendOtp,
  fetchVerifiedOtp,
} from '../../../redux/OtpSendSlice/OtpSendSlice';
import { toast } from 'react-toastify';

const OtpSend = ({ showOtpModal, setShowOtpModal }) => {
  const dispatch = useDispatch();
  const { isLoadingOtpSend, isLoadingVerifiedOtp } = useSelector(
    (state) => state.otpSlices
  );
  const [passwordError, setPasswordError] = useState('');
  const [email, setEmail] = useState('');
  const [showOtpField, setShowOtpField] = useState(false);
  const [otp, setOtp] = useState('');
  const [emailError, setEmailError] = useState('');
  const [otpError, setOtpError] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [resetPassword, setResetPasswoed] = useState('');

  const handleClose = () => {
    setShowOtpModal(false);
    setShowOtpField(false);
    setEmail('');
    setOtp('');
    setEmailError('');
    setOtpError('');
    setNewPassword('');
    setConfirmPassword('');
    setIsVerified(false);
  };

  const handleChange = (e) => {
    if (otpError) {
      setOtpError('');
    }
    setOtp(e);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (emailError) {
      setEmailError('');
    }
  };

  const handlePasswordChange = (e) => {
    setNewPassword(e.target.value);
  };

  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);
  };

  const sendOtp = () => {
    const trimmedEmail = email.trim();

    if (trimmedEmail === '') {
      setEmailError('Email is required');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setEmailError('Please enter a valid email address');
      return;
    }

    dispatch(fetchSendOtp(trimmedEmail))
      .unwrap()
      .then((res) => {
        toast.dismiss();
        toast.success('Please check your email', {
          position: 'top-right',
        });
        setShowOtpField(true);
      })
      .catch((err) => {
        toast.dismiss();
        toast.error(`${err?.response?.data}`, {
          position: 'top-right',
        });
      });
  };

  const verifiedOtp = () => {
    if (!otp || otp.length !== 6) {
      setOtpError('OTP is required');
      return;
    }

    dispatch(fetchVerifiedOtp({ email, otp }))
      .unwrap()
      .then((res) => {
        if (res.data.status.isSuccess) {
          toast.dismiss();
          toast.success('OTP verified successfully!', {
            position: 'top-right',
          });
          setIsVerified(true);
        } else {
          toast.dismiss();
          toast.error(`${res?.data?.status?.errorMessage}`, {
            position: 'top-right',
          });
        }
      })
      .catch((err) => {
        toast.dismiss();
        toast.error(`${err?.response?.data?.status?.errorMessage}`, {
          position: 'top-right',
        });
      });
  };

  const handleConfirmNewPassword = () => {
    if (
      newPassword !== confirmPassword ||
      newPassword.trim().length == 0 ||
      confirmPassword.trim().length == 0
    ) {
      toast.error('Passwords do not match!', {
        position: 'top-right',
      });
      return;
    }
    dispatch(fetchResetPassword({ email: email, password: newPassword }))
      .unwrap()
      .then((res) => {
        // console.log('res :>> ', res);
        if (res.data.status.isSuccess) {
          toast.success(`${res?.data?.data}`, {
            position: 'top-right',
          });
          setIsVerified(true);
          handleClose();
        } else {
          toast.error(`${res?.data?.status?.errorMessage}`, {
            position: 'top-right',
          });
        }
      })
      .catch((err) => {
        toast.error(`${err?.response?.data?.status?.errorMessage}`, {
          position: 'top-right',
        });
      });
  };

  return (
    <Modal show={showOtpModal} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>
          {isVerified ? 'Set New Password' : 'Reset Password'}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {!isVerified ? (
          <>
            <InputGroup className='mb-3'>
              <Form.Control
                name='email'
                value={email}
                onChange={handleEmailChange}
                placeholder='Enter your email'
                aria-label="Recipient's email"
                aria-describedby='basic-addon2'
                isInvalid={!!emailError}
                disabled={showOtpField}
              />
              <Form.Control.Feedback type='invalid'>
                {emailError}
              </Form.Control.Feedback>
            </InputGroup>
            <Button variant='primary' onClick={sendOtp}>
              {isLoadingOtpSend ? 'Loading...' : 'Send OTP'}
            </Button>
            {showOtpField && (
              <div className='mt-3'>
                <OtpInput
                  containerStyle={{ width: '100%' }}
                  inputStyle={{
                    width: '2rem',
                    height: '2rem',
                    margin: '0.5rem',
                    fontSize: '1.5rem',
                    borderRadius: '4px',
                    border: '1px solid rgba(0,0,0,0.3)',
                  }}
                  value={otp}
                  onChange={handleChange}
                  numInputs={6}
                  separator={<span>-</span>}
                />
                {otpError && (
                  <div style={{ color: 'red', marginTop: '10px' }}>
                    {otpError}
                  </div>
                )}
                <Button
                  variant='primary'
                  className='mt-3'
                  onClick={verifiedOtp}
                >
                  {isLoadingVerifiedOtp ? 'Loading....' : 'Verify OTP'}
                </Button>
              </div>
            )}
          </>
        ) : (
          <>
            <Form.Group className='mb-3'>
              <Form.Control
                type='password'
                value={newPassword}
                onChange={handlePasswordChange}
                placeholder='Enter new password'
              />
            </Form.Group>
            <Form.Group className='mb-3'>
              <Form.Control
                type='password'
                value={confirmPassword}
                onChange={handleConfirmPasswordChange}
                placeholder='Confirm new password'
              />
            </Form.Group>
            <Button
              variant='primary'
              className='mt-3'
              onClick={handleConfirmNewPassword}
            >
              Confirm
            </Button>
          </>
        )}
      </Modal.Body>
    </Modal>
  );
};

export default OtpSend;
