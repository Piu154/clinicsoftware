import React from "react";
import HighchartsReact from 'highcharts-react-official';
import Highcharts from 'highcharts';

const VerticalBarChart = () => {
   const chartOptions = {
      chart: {
         type: 'column',
      },
      title: {
         text: 'Highcharts Bar Chart',
      },
      xAxis: {
         categories: [1991, 1992, 1993, 1994, 1995, 1996, 1997, 1998, 1999],
         title: {
            text: 'Year',
         },
      },
      yAxis: {
         min: 0,
         title: {
            text: 'Value',
         },
      },
      legend: {
         align: 'center',
         verticalAlign: 'top',
         borderWidth: 0,
      },
      plotOptions: {
         column: {
            pointPadding: 0.2,
            borderWidth: 0,
         },
      },
      series: [
         {
            name: 'Patient Enrolled',
            data: [44, 40, 41, 37, 22, 41, 20, 35, 6, 32, 25, 16],
            color: "rgba(54, 162, 235, 0.5)",
         },
         {
            name: 'Patient Recovered',
            data: [23, 42, 35, 27, 43, 22, 17, 31, 42, 22, 12, 16],
            color: "#45D2B9",
         },
      ],
   };

   const chartHeight = 300; // Set the desired height for the Highcharts chart

   return (
      <div className="bg-white rounded py-2">
         <HighchartsReact highcharts={Highcharts} options={chartOptions} containerProps={{ style: { height: `${chartHeight}px` } }} />
      </div>
   );
};

export default VerticalBarChart;
