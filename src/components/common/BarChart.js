import React from 'react';
import HighchartsReact from 'highcharts-react-official';
import Highcharts from 'highcharts';

const BarChart = () => {
  const data = {
    labels: [],
    datasets: [
      {
        label: 'My First Dataset',
        data: [39, 20, 2320, 233, 239, 23923, 3902],
        fill: false,
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1,
        backgroundColor: ['#1a2953'],
        borderColor: [['#1a2953']],
      },
    ],
  };

  const options = {
    chart: {
      type: 'bar',
    },
    title: {
      text: 'My Chart Title',
    },
    xAxis: {
      categories: data.labels,
    },
    yAxis: {
      title: {
        text: 'Y-axis Label',
      },
    },
    series: data.datasets,
  };

  return (
    <div>
      <HighchartsReact highcharts={Highcharts} options={options} />
    </div>
  );
};

export default BarChart;
