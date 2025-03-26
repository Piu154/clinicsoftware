import React, { useEffect, useRef, useState } from 'react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Tooltip } from 'antd';
import { MdArrowDropDown, MdArrowDropUp } from 'react-icons/md';
import { Button, Card, Col, Form, Row } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchEditService,
  fetchServiceCode,
  fetchServiceCodeLists,
} from '../../../redux/settingApiSlice/SettingSlice';
import Skeleton from 'react-loading-skeleton';
import { useContext } from 'react';
import { Context } from '../../../components/common/AppCentralisedDataStore';
import { AgGridReact } from 'ag-grid-react';
import RunningLoader from '../../../UI/Loader/RunningLoader';

const ServiceCodeSetting = () => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [selectedService, setSelectedService] = useState({});
  const [codeType, setCodeType] = useState([]);
  const [updatedRow, setUpdatedRow] = useState([]);
  const [openIndex, setOpenIndex] = useState(null);
  const [updatedName, setUpdatedName] = useState('');
  const [all, setAll] = useState(null);
  const { inputFields, inputFieldsValue } = useContext(Context);
  const {
    serviceCode,
    isLoadingServiceCode,
    serviceCodeLists,
    isLoadingCodeLists,
    isLoadingEditServiceCode,
  } = useSelector((state) => state.SettingSliceList);

  // console.log('codeType', codeType)
  const toggleOpen = (index, row) => {
    setSelectedService(row);
    dispatch(fetchServiceCodeLists({ inputFields, row }));
    setOpenIndex(openIndex === index ? null : index);
  };

  useEffect(() => {
    if (inputFields !== '') dispatch(fetchServiceCode(inputFields));
  }, [dispatch, inputFields]);

  useEffect(() => {
    setCodeType(serviceCode);
  }, [serviceCode]);

  useEffect(() => {
    setUpdatedRow(
      serviceCodeLists
        .filter((x) => x.codestatus === 'true')
        ?.map((x) => x.procCode)
    );
    setUpdatedName(selectedService.type);
  }, [selectedService, serviceCodeLists]);

  const handleCheckboxChange = (params, e) => {
    if (e.target.checked) {
      setUpdatedRow((prevUpdatedRows) => [
        ...prevUpdatedRows,
        params.data.procCode,
      ]);
    } else if (!e.target.checked) {
      setAll(params.data.procCode);
    }
  };
  // console.log('first', serviceCodeLists.filter((x) => x.codestatus === "true")?.map(x => x.procCode))

  useEffect(
    () => {
      const newData = updatedRow?.filter((x) => x !== all);
      setUpdatedRow(newData);
    },
    [all],
    updatedRow
  );

  // console.log('updatedRow', updatedRow)

  const [columnDefs] = useState([
    {
      headerName: 'Select',
      field: 'codestatus',
      width: 100,
      maxWidth: 110,
      filter: false,
      editable: true,
      cellRenderer: (params) => {
        return (
          <input
            type='checkbox'
            defaultChecked={params.value === 'true' ? true : false} // Use checked to set the checkbox state
            onChange={(e) => handleCheckboxChange(params, e)}
          />
        );
      },
    },
    {
      headerName: 'Proccode',
      field: 'procCode',
      width: 100,
      maxWidth: 200,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps '>{params.value}</p>;
      },
    },
    {
      headerName: 'Description',
      field: 'descript',
      width: 1000,
      maxWidth: 1000,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps '>{params.value}</p>;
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
    setRowData(serviceCodeLists);
    // setGridApi(params);
  };

  const handleSave = async () => {
    try {
      const finalValues = {
        Id: selectedService.id,
        ClinicId: inputFields,
        Type: updatedName,
        Codes: updatedRow,
      };
      // console.log('finalValues', finalValues)
      dispatch(fetchEditService(finalValues))
        .unwrap()
        .then((res) => {
          if (res.data === 'Apply changes done.') {
            toast.success('Service Update Successfully', {
              position: 'top-right',
            });
            setUpdatedName('');
            setUpdatedRow([]);
            dispatch(fetchServiceCode(inputFields));
            dispatch(
              fetchServiceCodeLists({ inputFields, row: selectedService })
            );
          } else {
            toast.error('Service Update Failed', {
              position: 'top-right',
            });
          }
        })
        .catch((error) => {
          console.error('Error:', error);
          toast.error('Service Update Failed', {
            position: 'top-right',
          });
        });
    } catch (error) {
      console.log('error...', error);
    }
  };

  return (
    <>
      <div className='bg-primary rounded-top p-3 mt-2'>
        <Row>
          <Col sm={3} md={3} lg={3}>
            <p className='progress_heading text-white mb-0'>Type</p>
          </Col>
          <Col sm={7} md={7} lg={7}>
            {' '}
            <p className='progress_heading text-white mb-0'>Values</p>
          </Col>
          <Col
            sm={2}
            md={2}
            lg={2}
            className='d-flex justify-content-center mb-0'
          >
            {' '}
            <span className='progress_heading text-white '>Actions</span>
          </Col>
        </Row>
      </div>
      <Card className='rounded-0 p-3 mb-3'>
        {isLoadingServiceCode ? (
          <Skeleton
            count={15}
            style={{ height: '2rem' }}
            baseColor='#f7f7f7'
            highlightColor='#D4D4D8'
            width='100%'
          />
        ) : (
          <>
            {codeType.length === 0 ? (
              inputFields === 0 ? (
                <h5 className='text-center' style={{ color: '#6C757D' }}>
                  {' '}
                  Please Select a Clinic{' '}
                </h5>
              ) : (
                <h5 className='text-center' style={{ color: '#6C757D' }}>
                  {' '}
                  No Service Codes Available For {inputFieldsValue}{' '}
                </h5>
              )
            ) : (
              codeType?.map((row, index) => (
                <div key={index} className='mt-2'>
                  <Row>
                    <Col sm={3} md={3} lg={3}>
                      <p className='progress_heading text_color mb-0'>
                        {row.type}
                      </p>
                    </Col>
                    <Col sm={7} md={7} lg={7}>
                      <Form.Control
                        type='text'
                        placeholder=''
                        style={{ width: '100%' }}
                        value={row.codes}
                      />
                    </Col>
                    <Col
                      sm={2}
                      md={2}
                      lg={2}
                      className='d-flex justify-content-center'
                    >
                      <span onClick={() => toggleOpen(index, row)}>
                        {openIndex === index ? (
                          <Tooltip placement='top' title='Shrink'>
                            <span className='progress_heading text_color '>
                              Shrink
                            </span>
                            <MdArrowDropDown
                              style={{
                                fontSize: '1.4rem',
                                cursor: 'pointer',
                              }}
                            />
                          </Tooltip>
                        ) : (
                          <Tooltip placement='top' title='Expand'>
                            <span className='progress_heading text_color '>
                              Expand
                            </span>
                            <MdArrowDropUp
                              style={{
                                fontSize: '1.4rem',
                                cursor: 'pointer',
                              }}
                            />
                          </Tooltip>
                        )}
                      </span>
                    </Col>
                  </Row>
                  {openIndex === index && (
                    <div className='mb-3'>
                      {isLoadingCodeLists ? (
                        <div
                          className='mt-0'
                          style={{ height: '80vh', width: '100%' }}
                        >
                          {' '}
                          <Skeleton
                            count={15}
                            style={{ height: '2rem' }}
                            baseColor='#f7f7f7'
                            highlightColor='#D4D4D8'
                            width='100%'
                          />
                        </div>
                      ) : (
                        <Card
                          className='ag-theme-alpine mt-1 p-3'
                          style={{
                            height: '40vh',
                            width: '100%',
                            color: '#1b2a55',
                          }}
                        >
                          <Row className='mb-2'>
                            <Col sm={6} md={6} lg={6}>
                              <Form.Control
                                type='text'
                                placeholder='Service Name'
                                className='fit'
                                style={{ width: '70%' }}
                                defaultValue={row.type}
                                // value={row.type}
                                onChange={(e) => setUpdatedName(e.target.value)}
                              />
                            </Col>
                            <Col
                              sm={6}
                              md={6}
                              lg={6}
                              className='d-flex justify-content-end'
                            >
                              <Button
                                className='btn btn-primary'
                                style={{ height: 'max-content' }}
                                onClick={() => handleSave()}
                              >
                                {isLoadingEditServiceCode ? (
                                  <>
                                    Updating
                                    <RunningLoader
                                      fontSize={'1rem'}
                                      width={'1.75rem'}
                                    />
                                  </>
                                ) : (
                                  'Update'
                                )}
                              </Button>
                            </Col>
                            {/* <Col>
                          <input
                            type="checkbox"
                            checked={updatedRow && updatedRow.length === rowData.length}
                            onChange={(e) => selectAll(e)}
                          />
                        </Col> */}
                          </Row>
                          <AgGridReact
                            ref={gridRef}
                            rowData={rowData}
                            columnDefs={columnDefs}
                            defaultColDef={defaultColDef}
                            animateRows={true}
                            rowSelection='multiple'
                            onGridReady={onGridReady}
                            enableBrowserTooltips={true}
                            pagination={true}
                            paginationPageSize={50}
                            debounceVerticalScrollbar={true}
                            // paginationAutoPageSize={true}
                          />
                        </Card>
                      )}{' '}
                    </div>
                  )}
                </div>
              ))
            )}
          </>
        )}
      </Card>
    </>
  );
};
export default ServiceCodeSetting;
