import React, { useContext, useEffect, useState } from 'react';
import { Button, Card, Col, Form, Row } from 'react-bootstrap';
import axiosInstance from '../../../helper/axiosInstance/axiosInstance';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import Skeleton from 'react-loading-skeleton';
import { fetchMarketingCost } from '../../../redux/settingApiSlice/KpiSettingSlice';
import { Context } from '../../../components/common/AppCentralisedDataStore';

const KPISetting = () => {
  const dispatch = useDispatch();
  const [costs, setCosts] = useState({});
  const [loading, setLoading] = useState({});
  const { inputFields } = useContext(Context);
  const { marketingCost, isLoadingMarketingCost } = useSelector(
    (state) => state.KPISettingSlice
  );

  useEffect(() => {
    if (inputFields !== '') {
      dispatch(fetchMarketingCost(inputFields));
    }
  }, [inputFields]);

  useEffect(() => {
    // Initialize costs state with marketingCost data
    const initialCosts = marketingCost.reduce((acc, item) => {
      acc[item.id] = item.calculateValue || '';
      return acc;
    }, {});
    setCosts(initialCosts);
  }, [marketingCost]);

  const handleCostChange = (id, value) => {
    setCosts((prevCosts) => ({
      ...prevCosts,
      [id]: value,
    }));
  };

  const handleSubmit = async (item) => {
    setLoading((prev) => ({ ...prev, [item.id]: true }));
    try {
      const finalValues = {
        kpiName: item.kpiName,
        CalculateValue: costs[item.id],
        clinicId: inputFields,
      };

      const response = await axiosInstance.post(
        '/api/dashboard/upsert-kpis',
        finalValues
      );
      if (response?.status === 200) {
        dispatch(fetchMarketingCost(inputFields));
        toast.success(`${item.kpiName} Updated Successfully`, {
          position: 'top-right',
        });
        // Optionally refresh the marketing cost data here
      } else {
        toast.error(`${item.kpiName} Update Failed`, { position: 'top-right' });
      }
    } catch (error) {
      console.error('error', error);
      toast.error('An Error Occurred', { position: 'top-right' });
    } finally {
      setLoading((prev) => ({ ...prev, [item.id]: false }));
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
        {isLoadingMarketingCost ? (
          <Skeleton
            count={15}
            style={{ height: '2rem' }}
            baseColor='#f7f7f7'
            highlightColor='#D4D4D8'
            width='100%'
          />
        ) : (
          <>
            {marketingCost?.map((item) => (
              <Row key={item.id} className='mb-2 align-items-center'>
                <Col sm={3} md={3} lg={3}>
                  <p className='d-flex align-items-center progress_heading text_color mb-0'>
                    {item.kpiName}
                  </p>
                </Col>
                <Col sm={7} md={7} lg={7}>
                  <Form.Control
                    type='text'
                    placeholder='Add Amount'
                    value={costs[item.id]}
                    onChange={(e) => handleCostChange(item.id, e.target.value)}
                    disabled={loading[item.id]}
                  />
                </Col>
                <Col
                  sm={2}
                  md={2}
                  lg={2}
                  className='d-flex justify-content-center mb-0'
                >
                  <Button
                    onClick={() => handleSubmit(item)}
                    disabled={loading[item.id]}
                  >
                    {loading[item.id] ? 'Updating...' : 'Update'}
                  </Button>
                </Col>
              </Row>
            ))}
          </>
        )}
      </Card>
    </>
  );
};

export default KPISetting;
