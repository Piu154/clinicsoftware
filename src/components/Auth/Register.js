import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Form, Col, Container, Row } from 'react-bootstrap';
import { singUp } from '../../redux/authSlice/AuthSlice';
import { toast } from 'react-toastify';
import { initialValues, validationSchema } from '../models/registerModal';
import { Formik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import Button from '../../UI/Button/Button';

const Register = () => {
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const { isFetching, message } = useSelector((state) => state.auth);

  const loginSubmit = (values, { resetForm }) => {
    const { password, email } = values;
    dispatch(singUp({ password, email }))
      .unwrap()
      .then(() => {
        resetForm();
        toast.success('Successfully Registered', {
          position: 'top-right',
        });
        navigate('/login');
      })
      .catch(() => {
        resetForm();
        toast.warning(message, {
          position: 'top-right',
        });
        navigate('/login');
      });
  };

  return (
    <>
      <div className='vh-100 w-100 auth_container '>
        <Container className=' h-100 w-100 d-flex justify-content-center mx-auto align-items-center'>
          <div className='login_card   p-4' style={{ maxWidth: '500px' }}>
            <h1
              className='my-2 login_card_title'
              style={{ fontWeight: 'bold' }}
            >
              Register
            </h1>
            <small className='text-secondary '>
              {' '}
              You have an account?
              <Link
                className='mx-2 cursors'
                style={{ color: '#00cbe6', textDecoration: 'underline' }}
                to={'/login'}
              >
                Login
              </Link>
            </small>
            <div className='my-4'>
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={loginSubmit}
              >
                {({
                  values,
                  errors,
                  touched,
                  handleChange,
                  handleBlur,
                  handleSubmit,
                  isSubmitting,
                }) => (
                  <Form onSubmit={handleSubmit}>
                    <Row className='my-4'>
                      <Col lg={12} sm={12}>
                        <Form.Group className='my-2'>
                          <Form.Label>email</Form.Label>
                          <Form.Control
                            type='email'
                            className={`form-control shadow-none  ${
                              !!touched.email && errors.email
                                ? 'is-invalid '
                                : values.email && 'is-valid'
                            }`}
                            name='email'
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.email}
                            // touched={touched.email}
                            autoComplete='off'
                            placeholder='Email'
                          />
                          {touched.email && errors.email && (
                            <small className='text-danger'>
                              {errors.email}
                            </small>
                          )}
                        </Form.Group>
                      </Col>
                      <Col lg={12} sm={12}>
                        <Form.Group className='my-2 position-relative'>
                          <Form.Label>Password</Form.Label>
                          <Form.Control
                            type='password'
                            className={`form-control shadow-none  ${
                              !!touched.password && errors.password
                                ? 'is-invalid '
                                : values.password && 'is-valid'
                            }`}
                            name='password'
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.password}
                            // touched={touched.password}
                            autoComplete='off'
                            placeholder='Password'
                          />

                          {touched.password && errors.password && (
                            <small className='text-danger'>
                              {errors.password}
                            </small>
                          )}
                        </Form.Group>
                      </Col>
                      <Col lg={12} sm={12}>
                        <Form.Group className='my-2 position-relative'>
                          <Form.Label>Confirm Password</Form.Label>
                          <Form.Control
                            type='password'
                            className={`form-control shadow-none  ${
                              !!touched.confirmPassword &&
                              errors.confirmPassword
                                ? 'is-invalid '
                                : values.confirmPassword && 'is-valid'
                            }`}
                            name='confirmPassword'
                            onChange={handleChange}
                            onBlur={handleBlur}
                            value={values.confirmPassword}
                            // touched={touched.confirmPassword}
                            autoComplete='off'
                            placeholder='confirmPassword'
                          />

                          {touched.confirmPassword &&
                            errors.confirmPassword && (
                              <small className='text-danger'>
                                {errors.confirmPassword}
                              </small>
                            )}
                        </Form.Group>
                      </Col>
                    </Row>
                    <Button
                      title='Register'
                      isFetching={isFetching}
                      type='submit'
                      className='ne_btn  mt-4 w-100 ne_btn_primary d-flex justify-content-center align-items-center'
                    />
                  </Form>
                )}
              </Formik>
            </div>
            {/* <div className="justify-content-center mb-4 d-flex">
              <div>
                <a
                  href=""
                  className=""
                  style={{ color: "#00cbe6", textDecoration: "underline" }}
                >
                  forgot password?
                </a>
              </div>
            </div> */}
          </div>
        </Container>
      </div>
    </>
  );
};

export default Register;
