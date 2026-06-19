import React, { useCallback, useContext, useEffect, useRef } from 'react';
import { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import SelectedPatientOverview from '../../../../components/PatientOverviews/SelectedPatientOverview';
import moment from 'moment';
import Grid from '../../../../components/common/ModalGrid';
import { FaFileDownload } from 'react-icons/fa';
import { Context } from '../../../../components/common/AppCentralisedDataStore';
import RunModal from './RunCampPatient/RunModal';

const CampPatientModal = ({
  isCampPatientOpen,
  setIsCampPatientOpen,
  data,
}) => {
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [runModal, setRunModal] = useState(false);
  const { inputFieldsValue, setPatientInputFields } = useContext(Context);
  const { AddEditCampaign, isLoadingAddEditCampaign } = useSelector(
    (state) => state.FollowUpCampaignsList
  );

  const handleClose = () => {
    setIsCampPatientOpen(false);
  };

  const openPatientOverView = (params) => {
    setPatientInputFields(params?.data?.patientId);
    setPatientOverViewData(params?.data?.patientId);
    setPatientOverViewModal(true);
  };

  const [columnDefs] = useState([
    {
      headerName: 'Patient',
      field: 'name',
      floatingFilter: true,
      width: 240,
      minWidth: 230,
      cellRenderer: function (params) {
        return (
          <p
            className='ag_grid_caps cursors head_td '
            onClick={() => openPatientOverView(params)}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: 'Email Id',
      field: 'email',
      width: 370,
      minWidth: 360,
      cellRenderer: function (params) {
        return <p className=' '>{params.value}</p>;
      },
    },
    {
      headerName: 'Phone no.',
      field: 'phonenumber',
      width: 250,
      minWidth: 240,
      cellRenderer: function (params) {
        return <p className=' '>{params.value}</p>;
      },
    },
    {
      headerName: 'Next Appt Date',
      field: 'nextRegular',
      width: 140,
      minWidth: 130,
      cellRenderer: function (params) {
        return (
          <p className='  '>
            {/* {moment(params.value).format("MM-DD-YYYY")} */}
            {params.value === null
              ? '....'
              : moment(params.value).format('MM-DD-YYYY')}
          </p>
        );
      },
    },
    {
      headerName: 'Last Appt Date',
      field: 'lastVisit',
      width: 140,
      minWidth: 130,
      cellRenderer: function (params) {
        return (
          <p className='  '>
            {' '}
            {params.value === null
              ? '....'
              : moment(params.value).format('MM-DD-YYYY')}
          </p>
        );
      },
    },
  ]);

  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    height: 100,
    minWidth: 100,
  };

  useEffect(() => {
    setRowData(AddEditCampaign?.data?.data);
  }, [AddEditCampaign]);

  const onBtnExport = useCallback(() => {
    const params = {
      fileName: `${inputFieldsValue} Campaign Patient.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <Modal
        size='xl'
        show={isCampPatientOpen}
        onHide={handleClose}
        className=''
        aria-labelledby='contained-modal-title-vcenter'
      >
        <Modal.Header closeButton>
          <Modal.Title> Patients in Campaign : {data.camp} </Modal.Title>
        </Modal.Header>
        <div className='d-flex justify-content-end mr-3 mt-2'>
          {rowData && rowData?.length > 0 && (
            <Button
              onClick={onBtnExport}
              className='d-flex exportBtn align-items-center '
            >
              Export
              <FaFileDownload className='mx-1' />
            </Button>
          )}
        </div>
        <Modal.Body className='mb-1 pt-0  '>
          <Grid
            // onGridReady={onGridReady}
            columnDefs={columnDefs}
            rowData={rowData}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadingAddEditCampaign}
          />
        </Modal.Body>
        <Modal.Footer className='justify-content-end'>
          <Button className='btn btn-primary' onClick={() => setRunModal(true)}>
            Send to GHL
          </Button>
        </Modal.Footer>
      </Modal>
      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
         isOpd={false}
      />
      <RunModal
        runModal={runModal}
        setRunModal={setRunModal}
        runCampData={data}
      />
    </>
  );
};

export default CampPatientModal;
