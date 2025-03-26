import moment from 'moment';
import React from 'react';
import { Button, Modal, Table } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import Skeleton from 'react-loading-skeleton';
import { List } from 'antd';
const ViewProviderModal = ({
  showModal,
  setShowModal,
  viewData,
  clinicsData,
}) => {
  const handleClose = () => setShowModal(false);

  const { slots, slotsLoading } = useSelector((state) => state.clinics);

  // console.log('slots', slots)
  return (
    <>
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Appointment Slots</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {slotsLoading ? (
            <Skeleton
              count={30}
              style={{ height: '3rem' }}
              baseColor='#f7f7f7'
              highlightColor='#D4D4D8'
              width='100%'
            />
          ) : (
            <>
              {slots && slots?.length > 0 ? (
                <Table striped bordered hover>
                  <thead className='text-center'>
                    {/* <tr>
                      <th>nexHealth Location Id</th>
                      <th>Provider Id</th>
                    </tr> */}
                  </thead>
                  <tbody className='text-center'>
                    {/* <tr>
                      <td>{clinicsData.nexHealthlocationId}</td>
                      <td>{viewData.providerId}</td>
                    </tr> */}
                    <tr>
                      {/* <th>Operatory Id </th> */}
                      <th> Slots Time</th>
                    </tr>
                    <>
                      {slots?.map((item, index) => (
                        <tr key={index}>
                          {/* <th>{item.operatory_id}</th> */}
                          <th>
                            <span>
                              {' '}
                              {moment(new Date(item.startTime)).format(
                                'MM-DD-YYYY hh:mm A'
                              )}
                            </span>
                          </th>
                        </tr>
                      ))}
                    </>
                  </tbody>
                </Table>
              ) : (
                <>
                  <List />
                </>
              )}
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant='secondary' onClick={() => setShowModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ViewProviderModal;
