import React, {
  useCallback,
  useContext,
  useEffect,
  useState,
  useRef,
} from 'react';
import { Button, Modal } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { FaFileDownload } from 'react-icons/fa';
import { Context } from '../../../../components/common/AppCentralisedDataStore';
import Grid from '../../../../components/common/ModalGrid';
import {
  fetchDoctorDashBoard,
  fetchGross,
  fetchGrossGraphData,
} from '../../../../redux/DoctorSlice/doctorSlice';
import ProductionLeader from './ProductionLeader';
import Highcharts, { color } from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

import { Switch, Tooltip } from 'antd';
// import GrossChart from '../../../../components/common/GrossChart';

const Gross = ({ grossOpen, setGrossOpen }) => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [showZeroPer, setShowZeroPer] = useState(true); // True to show rows with 0.00 by default

  const { inputFieldsValue, inputFields, startDate, endDate } =
    useContext(Context);
  const { grossData, isLoadinggrossData, grossGraphData } = useSelector(
    (state) => state.doctorSlice
  );

  const chartOptions = {
    chart: {
      type: 'column',
      height: 410,
    },
    title: {
      text: 'Collection Data Overview',
    },
    xAxis: {
      categories:
        fetchGrossGraphData.length > 0
          ? grossGraphData?.map((item) => {
              const date = new Date(item.procDate);
              const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
              const day = String(date.getDate()).padStart(2, '0');
              const year = date.getFullYear();
              return `${month}/${day}/${year}`; // Format as mm/dd/yyyy
            })
          : ['No data available'], // Fallback category
      title: {
        text: 'Date',
      },
      labels: {
        style: {
          fontSize: '12px',
        },
      },
    },
    yAxis: {
      title: {
        text: 'Total Sum',
      },
      labels: {
        formatter: function () {
          return `$${this.value.toFixed(2)}`; // Format y-axis labels as currency
        },
      },
    },
    series: [
      {
        name: 'Total Sum',
        data:
          grossGraphData.length > 0
            ? grossGraphData?.map((item) => item.totalSum) // Map totalSum for y-axis values
            : [0], // Fallback data
      },
    ],
    plotOptions: {
      column: {
        color: '#2788D4',
        dataLabels: {
          enabled: true,
          formatter: function () {
            return `$${this.y.toFixed(2)}`; // Format data labels as currency
          },
        },
      },
    },
  };

  console.log(' grossData', grossData);
  console.log(' grossgraphData CXCXCXCX--', grossGraphData);

  useEffect(() => {
    if (grossOpen) {
      dispatch(fetchGross({ inputFields, startDate, endDate }));
    }
  }, [grossOpen, dispatch, inputFields, startDate, endDate]);
  useEffect(() => {
    if (grossOpen) {
      dispatch(fetchDoctorDashBoard({ inputFields, startDate, endDate }));
    }
  }, [grossOpen, dispatch, inputFields, startDate, endDate]);

  useEffect(() => {
    if (showZeroPer) {
      setFilteredData(grossData);
    } else {
      const filtered = grossData.filter((item) => item.per !== 0.0);
      setFilteredData(filtered);
    }
  }, [grossData, showZeroPer]);

  const [columnDefs] = useState([
    {
      headerName: 'Code',
      field: 'code',
      floatingFilter: true,
      width: 250,
      minWidth: 100,
      cellRenderer: (params) => <p className='ag_grid_caps'>{params.value}</p>,
    },
    {
      headerName: 'Gross Production',
      field: 'grossProduction',
      width: 110,
      minWidth: 180,
      cellRenderer: (params) => (
        <p>
          {params.value?.toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD',
          })}
        </p>
      ),
    },
    {
      headerName: 'Count',
      field: 'count',
      width: 80,
      minWidth: 90,
      cellRenderer: (params) => <p>{params.value}</p>,
    },
    {
      headerName: '$Per',
      field: 'per',
      width: 80,
      minWidth: 90,
      cellRenderer: (params) => (
        <p>
          {params.value?.toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD',
          })}
        </p>
      ),
    },
    {
      headerName: 'Description',
      field: 'description',
      width: 600,
      minWidth: 580,
      cellRenderer: (params) => <p>{params.value}</p>,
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
    setRowData(grossData);
  };

  const handleClose = () => {
    setGrossOpen(false);
  };

  const onBtnExport = useCallback(() => {
    const params = {
      fileName: `${inputFieldsValue} Gross.csv`,
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <>
      <Modal
        size='xl'
        show={grossOpen}
        onHide={handleClose}
        aria-labelledby='contained-modal-title-vcenter'
      >
        <Modal.Header closeButton>
          <Modal.Title> Gross </Modal.Title>
        </Modal.Header>
        <div>
          <div style={{ textAlign: 'center' }}>
            {' '}
            <h4>Production by Provider(gross)</h4>
          </div>
        </div>
        <div style={{ width: '100%', height: '400px' }}>
          {' '}
          {/* Ensure the container has dimensions */}
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        </div>
        <div className='d-flex align-items-center justify-content-between mt-2 mx-3'>
          <div className='d-flex align-items-center'>
            <Tooltip placement='rightBottom' title={'Switch to hide zero'}>
              <Switch
                size='small'
                checked={showZeroPer}
                onChange={setShowZeroPer}
                className='switch-btn'
              />
            </Tooltip>
          </div>

          {rowData && rowData.length > 0 && (
            <Button
              onClick={onBtnExport}
              className='d-flex exportBtn align-items-center'
            >
              Export
              <FaFileDownload className='mx-1' />
            </Button>
          )}
        </div>

        <Modal.Body className='mb-1 pt-0'>
          {/* <GrossChart /> */}
          <Grid
            onGridReady={onGridReady}
            columnDefs={columnDefs}
            rowData={filteredData} // Use filtered data here
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadinggrossData}
            setRowData={setRowData}
          />
          <div
            className='summary-row'
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '' }}>
              <p style={{ fontWeight: 'bold', marginLeft: '18px' }}>Total</p>
              <div style={{ display: 'flex', gap: '0', marginLeft: '77px' }}>
                <span
                  style={{
                    backgroundColor: '#63d6c3',
                    padding: '5px 10px',
                    borderRadius: '20px',
                    fontWeight: 'bold',
                    color: 'white',
                  }}
                >
                  {(grossData?.[0]?.totalSum || 0)?.toLocaleString('en-US', {})}
                </span>
                <span
                  style={{
                    backgroundColor: '#63d6c3',
                    padding: '5px 10px',
                    borderRadius: '20px',
                    fontWeight: 'bold',
                    color: 'white',
                    marginLeft: '85px',
                  }}
                >
                  {(grossData?.[0]?.totalProcCount || 0)?.toLocaleString(
                    'en-US',
                    {}
                  )}
                </span>
                {/* <span
                  style={{
                    backgroundColor: '#63d6c3',
                    padding: '5px 10px',
                    borderRadius: '20px',
                    fontWeight: 'bold',
                    color: 'white',
                    marginLeft: '71px',
                  }}
                >
                </span> */}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '70px' }}>
            <div style={{ fontWeight: 'bold', marginRight: '5px' }}>
              {' '}
              <p>Average</p>
            </div>
            <div style={{ display: '', gap: '70px' }}>
              <span
                style={{
                  backgroundColor: '#63d6c3',
                  padding: '5px 10px',
                  borderRadius: '20px',
                  fontWeight: 'bold',
                  color: 'white',
                }}
              >
                {(grossData?.[0]?.avg || 0)?.toLocaleString('en-US', {})}
              </span>
              <span
                style={{
                  // backgroundColor: '#63d6c3',
                  padding: '5px 10px',
                  borderRadius: '20px',
                  // fontWeight: 'bold',
                  color: 'white',
                  marginLeft: '85px',
                }}
              ></span>
              <span
                style={{
                  backgroundColor: '#63d6c3',
                  padding: '5px 10px',
                  borderRadius: '20px',
                  fontWeight: 'bold',
                  color: 'white',
                  marginLeft: '121px',
                }}
              >
                {(grossData?.[0]?.perAvg || 0)?.toLocaleString('en-US', {})}
              </span>
            </div>
          </div>
          <ProductionLeader />
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Gross;
