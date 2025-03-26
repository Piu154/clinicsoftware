import React, { useContext, useEffect, useRef, useState } from 'react';
import Grid from '../../../../components/common/ModalGrid';
import { FaFileDownload } from 'react-icons/fa';
import { Button, Modal } from 'react-bootstrap';
import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCustomDashKPIModalData } from '../../../../redux/CustomDashboardSlice/CustomDashDataSlice';
import moment from 'moment';
import { Context } from '../../../../components/common/AppCentralisedDataStore';
import SelectedPatientOverview from '../../../../components/PatientOverviews/SelectedPatientOverview';

const KPIDataModal = ({ dataShow, setDataShow, kpiID }) => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const { startDate, endDate, inputFields, setPatientInputFields } =
    useContext(Context);
  const { CustomDashKPIModalData, isLoadingCustomDashKPIModalData } =
    useSelector((state) => state.CustomDashboardKPISlice);

  // console.log('CustomDashKPIModalData', CustomDashKPIModalData)
  useEffect(() => {
    // eslint-disable-next-line no-lone-blocks
    {
      dataShow &&
        dispatch(
          fetchCustomDashKPIModalData({
            kpiID: kpiID.id,
            clinicID: inputFields,
            startDate: startDate,
            endDate: endDate,
          })
        );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startDate, endDate, dataShow, inputFields, kpiID]);

  const openPatientOverView = (params) => {
    setPatientOverViewData(params?.data?.id);
    setPatientInputFields(params?.data?.id);
    setPatientOverViewModal(true);
  };

  const [columnDefs] = useState([
    {
      headerName: 'Patient',
      field: 'patient',
      floatingFilter: true,
      width: 270,
      minWidth: 300,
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
      headerName: 'Added On',
      field: 'addedOn',
      width: 100,
      minWidth: 100,
      cellRenderer: function (params) {
        return (
          <p className='  '>
            {/* {params.value} */}
            {moment(params.value).format('MM-DD-YYYY')}
          </p>
        );
      },
    },
    {
      headerName: 'Appmt Date',
      field: 'appmtdate',
      width: 100,
      minWidth: 100,
      cellRenderer: function (params) {
        return (
          <p className='  '>
            {/* {params.value} */}
            {moment(params.value).format('MM-DD-YYYY')}
          </p>
        );
      },
    },

    {
      headerName: 'Notes',
      field: 'howheard',
      width: 450,
      minWidth: 500,
      cellRenderer: function (params) {
        return <p className=' text-wrap '>{params.value}</p>;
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
    minWidth: 50,
    enableAutoSizeColumns: true,
    suppressSizeToFit: true,
  };

  const onGridReady = (params) => {
    // gridApi = params.api;
    setRowData(CustomDashKPIModalData.data);
  };

  const handleClose = () => {
    setDataShow(false);
  };

  const onBtnExport = useCallback(() => {
    const params = {
      fileName: `${kpiID.name}.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <Modal
        size='xl'
        show={dataShow}
        onHide={handleClose}
        className=''
        aria-labelledby='contained-modal-title-vcenter'
      >
        <Modal.Header closeButton>
          <Modal.Title> {kpiID.name} </Modal.Title>
        </Modal.Header>
        <div className='d-flex justify-content-end mr-3 mt-2'>
          {rowData && rowData.length > 0 && (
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
            onGridReady={onGridReady}
            columnDefs={columnDefs}
            rowData={rowData}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadingCustomDashKPIModalData}
            setRowData={setRowData}
          />
        </Modal.Body>
      </Modal>
      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
      />
    </div>
  );
};

export default KPIDataModal;
