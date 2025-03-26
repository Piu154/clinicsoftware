import React from 'react';
import { Formik } from 'formik';
import { Button, Form, Modal, Row, Col } from 'react-bootstrap';
import * as yup from 'yup';
import { TextInput } from './inputField';
import axiosInstance from '../../helper/axiosInstance/axiosInstance';
import { toast } from 'react-toastify';

// const phoneRegExp =
//   /^((\+[1-9]{1,4}[ -]?)|(\([0-9]{2,3}\)[ -]?)|([0-9]{2,4})[ -]?)*?[0-9]{3,4}[ -]?[0-9]{3,4}$/;

const initialValues = {
  CurrentPassword: '',
  NewPassword: '',
  ConfirmNewPassword: '',
};

const validationSchema = yup.object().shape({
  CurrentPassword: yup.string().required('Please enter your Current Password'),
  NewPassword: yup
    .string()
    .min(8)
    .required('Please enter your New Password')
    .matches(
      /^.*(?=.{8,})((?=.*[!@#$%^&*()\-_=+{};:,<.>]){1})(?=.*\d)((?=.*[a-z]){1})((?=.*[A-Z]){1}).*$/,
      'Password must contain at least 8 characters, one uppercase, one number and one special case character'
    ),
  ConfirmNewPassword: yup
    .string()
    .required('Please confirm your password')
    .when('NewPassword', {
      is: (NewPassword) =>
        NewPassword && NewPassword.length > 0 ? true : false,
      then: yup
        .string()
        .oneOf([yup.ref('NewPassword')], "Password doesn't match"),
    }),
});

const ChangePassword = ({
  showChangePassModal,
  setShowChangePassModal,
  modifyId,
  setShowEdit,
}) => {
  const changePasswordSubmit = async (values) => {
    const newValues = {
      Id: modifyId.id,
      CurrentPassword: values.CurrentPassword,
      NewPassword: values.NewPassword,
      ConfirmNewPassword: values.ConfirmNewPassword,
    };
    await axiosInstance
      .post('/api/user/changepassword', newValues)
      .then((res) => {
        toast.success('Successfully Change Password', {
          position: 'top-right',
        });
        setShowChangePassModal(false);
        setShowEdit(true);
      })
      .catch((err) => {
        toast.error(` Incorrect password`, {
          position: 'top-right',
        });
        // .
      });
  };

  const onClose = () => {
    setShowChangePassModal(false);
    setShowEdit(true);
  };
  return (
    <div>
      <Modal
        size='lg'
        show={showChangePassModal}
        onHide={onClose}
        className=''
        centered
        aria-labelledby='contained-modal-title-vcenter'
      >
        <Modal.Header closeButton>
          <Modal.Title>Reset Passward</Modal.Title>
        </Modal.Header>
        <Modal.Body className='my-2'>
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={changePasswordSubmit}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
              isSubmitting,
              setFieldValue,
            }) => (
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col lg={6}>
                    <TextInput
                      name='CurrentPassword'
                      type='password'
                      placeholder='Current Password'
                      display='Current Password'
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.CurrentPassword}
                      error={errors.CurrentPassword}
                      touched={touched.CurrentPassword}
                      required
                    />
                  </Col>
                  <Col lg={6}>
                    <TextInput
                      view='password'
                      name='NewPassword'
                      type='password'
                      placeholder='New Password'
                      display='New Password'
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.NewPassword}
                      error={errors.NewPassword}
                      touched={touched.NewPassword}
                      required
                    />
                  </Col>
                  <Col lg={6}>
                    <TextInput
                      name='ConfirmNewPassword'
                      type='password'
                      placeholder='*********'
                      display='Confirm New Password'
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.ConfirmNewPassword}
                      error={errors.ConfirmNewPassword}
                      touched={touched.ConfirmNewPassword}
                      required
                    />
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
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default ChangePassword;
