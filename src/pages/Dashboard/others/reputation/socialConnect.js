import React, { useState } from 'react';
import { Button, Col, Form, Modal, Row } from 'react-bootstrap';
import { toast } from 'react-toastify';
import ReactFacebookLogin from 'react-facebook-login';
import { GoogleLogin, GoogleOAuthProvider } from '@react-oauth/google';
import jwtDecode from 'jwt-decode';

const SocialConnect = ({ showSocialModal, setshowSocialModal }) => {
  const [page, setPage] = useState([]);
  const clientId =
    '127437498913-iospbmat52vb8smgsbgcu5ga86f4uas7.apps.googleusercontent.com'; // Replace with your actual client ID
  // console.log('page', page)
  // const handleLoginSuccess = (response) => {
  //    // Handle successful login
  //    console.log('Login success:', response);
  //    // onLoginSuccess(response);
  // };

  const handleLoginFailure = (error) => {
    // Handle login failure
    console.error('Login failed:', error);
    // onLoginFailure(error);
  };

  /////////////////////////////////////////////////////////////
  var myHeaders = new Headers();
  myHeaders.append('Cookie', 'sb=921pZWx1ifR16tJRiRJo7zp4');

  var requestOptions = {
    method: 'GET',
    headers: myHeaders,
    redirect: 'follow',
  };

  const responseFacebook = async (response) => {
    if (response.status === 'unknown') {
      toast.error('An Error Occurred', {
        position: 'top-right',
      });
    } else {
      // Fetch the list of pages the user manages
      const pagesResponse = await fetch(
        `https://graph.facebook.com/v18.0/me/accounts?access_token=${response.accessToken}`
      )
        .then((res) => res.json())
        .catch((error) => {
          console.error('Error fetching pages:', error);
          return null;
        });

      if (pagesResponse && pagesResponse.data) {
        // Here, you can list pages or select a specific page to work with
        // const page = pagesResponse.data[0]; // Example: select the first page
        // console.log('Page:', page);
        setPage(pagesResponse.data[0]);

        // Now you have the page access token, which you can use for page-specific requests
        // const pageAccessToken = page.access_token;
        // const pageId = page.id;

        // Example: Fetch page-specific data
        await fetch(
          `https://graph.facebook.com/v18.0/${page.id}?fields=id,name,overall_star_rating,rating_count&access_token=${page.access_token}`
        )
          .then((response) => response.json())
          .then((result) => console.log('Page data:', result))
          .catch((error) => console.log('Error fetching page data:', error));
      }
    }
  };

  const componentClicked = (e) => {
    console.log('Facebook btn clicked');
  };

  return (
    <>
      <Modal
        size='lg'
        show={showSocialModal}
        onHide={() => setshowSocialModal(false)}
        className=''
        centered
        aria-labelledby='contained-modal-title-vcenter'
      >
        <Modal.Header closeButton>
          <Modal.Title> Review Request Settings </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ padding: '1rem 1rem' }}>
          <h5 className='mb-2'>Google</h5>
          <Row>
            <Col lg={3} md={3}>
              Location URL
            </Col>
            <Col lg={9} md={9}>
              <Row className='mb-2'>
                <Form.Control
                  type='text'
                  placeholder='Enter Location URL'
                  // style={{ width: "50%" }}
                  // value={emailSubject}
                  // onChange={handleChangeSubject}
                />
              </Row>
              <Row className='d-flex justify-content-end'>
                <GoogleOAuthProvider clientId={clientId}>
                  <GoogleLogin
                    onSuccess={(credentialResponse) => {
                      // console.log('credentialResponse', credentialResponse)
                      const decodedHeader = jwtDecode(
                        credentialResponse.credential
                      );
                      // console.log(decodedHeader);
                    }}
                    onError={() => {
                      console.log('Login Failed');
                    }}
                    size='large'
                  />
                </GoogleOAuthProvider>
                {/* <Button
                           className="d-flex align-items-center"
                           style={{
                              backgroundColor: "#eb4848",
                              borderColor: "#eb4848",
                              width: "auto",
                           }}
                        >
                           <FaGoogle className="mr-2" />
                           CONNECT WITH GOOGLE
                        </Button> */}
              </Row>
            </Col>
          </Row>
          <hr />
          {/* {profile ? (
                  <div>
                     <h5>{profile?.name}</h5>
                     <h5>{profile?.email}</h5>
                    </div>
               ) : (
                  ""
               )} */}
          <h5 className='mb-2'>Facebook</h5>
          <Row>
            <Col lg={3} md={3}>
              Page URL
            </Col>
            <Col lg={9} md={9}>
              <Row className='mb-2'>
                <Form.Control
                  type='text'
                  placeholder='Enter Page URL'
                  // style={{ width: "50%" }}
                  // value={emailSubject}
                  // onChange={handleChangeSubject}
                />
              </Row>
              <Row className='d-flex justify-content-end'>
                <ReactFacebookLogin
                  appId='1347431775888553'
                  autoLoad={false}
                  fields='name,email,picture'
                  // scope="public_profile,email"
                  scope='email,pages_read_engagement,pages_read_user_content,pages_manage_engagement,pages_manage_metadata,pages_show_list'
                  onClick={componentClicked}
                  callback={responseFacebook}
                  onFailure={handleLoginFailure}
                  buttonStyle={{
                    fontSize: '1rem',
                    fontWeight: '400',
                    padding: '0.375rem 0.75rem',
                    fontFamily: 'inherit',
                    lineHeight: '1.5',
                    borderRadius: '0.25rem',
                  }}
                  containerStyle={{ display: 'flex', justifyContent: 'end' }}
                />
              </Row>
              <p className='text_color'>
                The Connect to Facebook button will bring you to a Facebook page
                to authorize access for Dental Software to your Facebook page.
                If you have multiple offices and Facebook pages, make sure all
                pages are selected on the Facebook selection screen. You will be
                able to select the specific office to connect to this practice
                after returning from Facebook.
              </p>
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer style={{ padding: '0.375rem 1rem' }}>
          <Button
            style={{ padding: '0.25rem 0.75rem' }}
            onClick={() => setshowSocialModal(false)}
          >
            {' '}
            OK
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default SocialConnect;
