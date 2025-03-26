import React, { useEffect, useRef, useState } from 'react';
import axiosInstance from '../../../../helper/axiosInstance/axiosInstance';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AgGridReact } from 'ag-grid-react';
import moment from 'moment';
import { Loader } from '../../../../UI/Loader/Loader';

const Production = () => {
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    getProductionData();
    // fetchPracticeIQ();
  }, []);

  const getProductionData = async () => {
    setIsLoading(true);
    await axiosInstance
      .get(`/api/Practice/get-production`)
      .then((res) => {
        setData(res.data);
        setIsLoading(false);
      })
      .catch((err) => {
        toast.error('Production Data Failed', {
          position: 'top-right',
        });
        setIsLoading(false);
      });
  };

  const [columnDefs] = useState([
    {
      headerName: 'Date',
      field: 'date',
      width: 500,
      maxWidth: 560,
      cellRenderer: function (params) {
        return (
          <p className='ag_grid_caps cursors head_td '>
            {moment(new Date(params.value)).format('MM/DD/YYYY')}
          </p>
        );
      },
    },
    {
      headerName: 'Day of Week',
      field: 'dayOfWeek',
      width: 360,
      maxWidth: 420,
      cellRenderer: function (params) {
        return <p className='  cursors '>{params.value}</p>;
      },
    },
    {
      headerName: '$Production',
      field: 'production',
      width: 220,
      maxWidth: 290,
      cellRenderer: function (params) {
        return <p className='  cursors '>{params.value}</p>;
      },
    },
    {
      headerName: '$Sched',
      field: 'sched',
      width: 220,
      maxWidth: 290,
      cellRenderer: function (params) {
        return <p className='  cursors '>{params.value}</p>;
      },
    },
  ]);

  const gridOptions = {
    columnDefs: columnDefs,

    defaultColDef: {
      groupTotalRow: 'bottom',
      filter: true,
      flex: 1,
      minWidth: 150,
      resizable: true,
      sortable: true,
      floatingFilter: true,
    },
  };

  const onGridReady = (params) => {
    setRowData(data);
  };

  return (
    <div>
      {isLoading ? (
        // <div className="mt-2" style={{ height: "80vh", width: "100%" }}>
        //   <Skeleton
        //     count={15}
        //     style={{ height: "2rem" }}
        //     baseColor="#f7f7f7"
        //     highlightColor="#D4D4D8"
        //     width="100%"
        //   />
        // </div>
        <Loader />
      ) : (
        <div
          className='ag-theme-alpine mt-3'
          style={{ height: '100vh', width: '100%' }}
        >
          <AgGridReact
            ref={gridRef}
            rowData={rowData}
            columnDefs={columnDefs}
            // defaultColDef={paymentDefaultColDef}
            animateRows={true}
            rowSelection='multiple'
            onGridReady={onGridReady}
            enableBrowserTooltips={true}
            pagination={true}
            paginationPageSize={50}
            debounceVerticalScrollbar={true}
            gridOptions={gridOptions}
            // paginationAutoPageSize={true}
          />
        </div>
      )}
    </div>
  );
};

export default Production;
