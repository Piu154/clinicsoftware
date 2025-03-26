// import React, { useContext, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import Highcharts from 'highcharts';
// import HighchartsReact from 'highcharts-react-official';

// // import { Context } from '../../../components/common/AppCentralisedDataStore';
// import { fetchGrossChart } from '../../redux/GrossChartSlice/GrossChartSlice';
// import { Context } from './AppCentralisedDataStore';
// const GrossChart = () => {
//   const dispatch = useDispatch();
//   const { inputFields, startDate, endDate } = useContext(Context);
//   const { grossChartData } = useSelector((state) => state.GrossChartSlices);
//   console.log('grosschartDataaaaaaaaaaa :>> ', grossChartData);
//   useEffect(() => {
//     dispatch(fetchGrossChart(inputFields, startDate, endDate));
//   }, [inputFields, startDate, endDate]);

//   const categories = grossChartData.categories || [];

//   const options = {
//     chart: {
//       type: 'column',
//     },

//     xAxis: {
//       categories: categories,
//       crosshair: true,
//       accessibility: {
//         description: '',
//       },
//     },
//     yAxis: {
//       min: 0,
//       title: {
//         text: '',
//       },
//     },
//     tooltip: {
//       valueSuffix: ' (1000 MT)',
//     },
//     plotOptions: {
//       column: {
//         pointPadding: 0.2,
//         borderWidth: 0,
//       },
//     },
//   };

//   return (
//     <div>
//       <HighchartsReact highcharts={Highcharts} options={options} />
//     </div>
//   );
// };

// export default GrossChart;
