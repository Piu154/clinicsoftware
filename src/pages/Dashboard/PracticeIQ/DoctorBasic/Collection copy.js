import React, { useCallback, useContext, useEffect } from 'react';
import { Button, Modal } from 'react-bootstrap';
import { useRef } from 'react';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FaFileDownload } from 'react-icons/fa';
import { Context } from '../../../../components/common/AppCentralisedDataStore';
import Grid from '../../../../components/common/ModalGrid';
import { fetchcollections } from '../../../../redux/CollectionSlice/CollectionSlice';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
const Collectioin = ({ collectionOpen, setcollectionOpen }) => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState([]);
  const { inputFieldsValue, inputFields, startDate, endDate } =
    useContext(Context);
  //   const { colectionData, isLoadingcollectionData } = useSelector(
  //     (state) => state.collectionSlice
  //   );

  const { colectionData, isLoadingcollectionData, colectionGraphData } =
    useSelector((state) => state.collection);

  console.log('colectionData :>> ', colectionData);
  console.log('rowData :>> ', rowData);

  const [columnDefs] = useState([
    {
      headerName: 'Provider Name',
      field: 'providerName',
      width: 80,
      minWidth: 90,
      cellRenderer: function (params) {
        console.log('params :>> ', params);
        return <p className=' '>{params.value}</p>;
      },
    },
    {
      headerName: 'Total Sum',
      field: 'totalSum',
      width: 110,
      minWidth: 120,
      cellRenderer: function (params) {
        return (
          <p className='  '>
            {params.value?.toLocaleString('en-US', {
              style: 'currency',
              currency: 'USD',
            })}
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
    minWidth: 50,
    enableAutoSizeColumns: true,
    suppressSizeToFit: true,
  };

  const onGridReady = (params) => {
    console.log(' :>> ');
    setRowData(colectionData);
  };

  const handleClose = () => {
    setcollectionOpen(false);
  };

  const onBtnExport = useCallback(() => {
    const params = {
      fileName: `${inputFieldsValue} Collectioin.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);
  const chartOptions = {
    chart: {
      type: 'column',
    },
    title: {
      text: 'Collection Data Overview',
    },
    xAxis: {
      categories:
        colectionGraphData.length > 0
          ? colectionGraphData?.map((item) => {
              const date = new Date(item.date);
              const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
              const day = String(date.getDate()).padStart(2, '0');
              const year = date.getFullYear();
              return `${month}/${day}/${year}`;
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
          colectionGraphData.length > 0
            ? colectionGraphData?.map((item) => item.totalSum) // Map totalSum for y-axis values
            : [0], // Fallback data
      },
    ],
    plotOptions: {
      column: {
        color: '#2788D4', // Set bar color here
        dataLabels: {
          enabled: true, // Show data labels on columns
          formatter: function () {
            return `$${this.y.toFixed(2)}`; // Format data labels as currency
          },
        },
      },
    },
  };

  // // Usage
  // Highcharts.chart('container', chartOptions);

  return (
    <>
      <Modal
        size='xl'
        show={collectionOpen}
        onHide={handleClose}
        className=''
        aria-labelledby='contained-modal-title-vcenter'
      >
        <Modal.Header closeButton>
          <Modal.Title> Collection </Modal.Title>
        </Modal.Header>
        <div
          style={{
            textAlign: 'center',

            fontWeight: '500',
            fontSize: '20px',
          }}
        >
          Collection Data
        </div>
        <div>
          {' '}
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        </div>
        <div className='d-flex justify-content-end mt-2 mr-3'>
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
            isLoading={isLoadingcollectionData}
            setRowData={setRowData}
          />
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Collectioin;
