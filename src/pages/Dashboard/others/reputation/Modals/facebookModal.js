import React from 'react';
// import { Button, Modal } from 'react-bootstrap';
// import { useDispatch, useSelector } from 'react-redux';
// import { useState } from 'react';
// import moment from 'moment';
// import { useEffect } from 'react';
// import { fetchFacebook, resetData } from '../../../../../redux/reviewSlice/facebookSlice';
// import { Loader } from '../../../../../UI/Loader/Loader';

const FacebookModal = ({ isFacebookModal, setIsFacebookModal }) => {
  // const dispatch = useDispatch()
  // const [apiData, setApiData] = useState([]);
  // const [loadingNewData, setLoadingNewData] = useState(false);
  // const faceBookData = useSelector((state) => state.FacebookSlice)

  // useEffect(() => {
  //    { isFacebookModal && dispatch(fetchFacebook()) }
  // }, [isFacebookModal])

  // const handleClose = () => {
  //    setIsFacebookModal(false);
  // };

  // useEffect(() => {
  //    if (faceBookData.status === "Success") {
  //       setApiData(faceBookData?.posts?.ratings)
  //       dispatch(resetData())
  //    }
  // }, [faceBookData])

  // const loadData = (url) => {
  //    // console.log('url', url)
  //    setLoadingNewData(true)
  //    var requestOptions = {
  //       method: 'GET',
  //       redirect: 'follow'
  //    };

  //    fetch(url, requestOptions)
  //       .then(response => response.text())
  //       .then(result => {
  //          setLoadingNewData(false)
  //          // console.log('JSON.parse(result)', JSON.parse(result))
  //          setApiData(JSON.parse(result))
  //       })
  //       .catch(error => {
  //          setLoadingNewData(false)
  //          console.log('error', error)
  //       });
  // };

  return (
    <>
      {/* <Modal
            size="xl"
            show={isFacebookModal}
            onHide={handleClose}
            className=""
            aria-labelledby="contained-modal-title-vcenter"
         >
            <Modal.Header closeButton>
               <Modal.Title>Association of Corporate Advisers & Executives</Modal.Title>
            </Modal.Header>
            <Modal.Body className="mb-1 pt-0  ">
               {faceBookData?.isLoading || loadingNewData ? (
                  <Loader paramsHeight={10} imgSize={"60px"} />
               ) : <div>
                  <table className="table table-bordered mt-2">
                     <thead>
                        <tr className=''>
                           <th scope="col" style={{ width: "140px" }}>Created Time</th>
                           <th scope="col">Message</th>
                           <th scope="col"> Impression</th>
                        </tr>
                     </thead>
                     <tbody>
                        {apiData?.data?.map((item, id) => (
                           <tr key={id} >
                              <td scope="col">{moment(item.created_time).format("MM-DD-YYYY")}</td>
                              <td scope="col">{item.review_text}</td>
                              <td scope="col">{item.recommendation_type}</td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>}
            </Modal.Body>
            <Modal.Footer className='d-flex justify-content-between'>

               {apiData?.paging?.previous && <Button onClick={() => loadData(apiData?.paging?.previous)}>Previous</Button>}
               {apiData?.paging?.next && <Button onClick={() => loadData(apiData.paging.next)}>Next</Button>}
            </Modal.Footer>
         </Modal> */}
    </>
  );
};

export default FacebookModal;
