import React, { useEffect } from 'react';
import Highcharts from 'highcharts';
import HighchartsDrilldown from 'highcharts/modules/drilldown';
import HighchartsReact from 'highcharts-react-official';
import Skeleton from 'react-loading-skeleton';

// Include your Highcharts license key here
Highcharts.setOptions({
  licenseKey: '51E5-5E71-4670-1B3B-A30E',
});

// Initialize the drilldown module
HighchartsDrilldown(Highcharts);

const DrilldownPieChart = ({ graphData, loading }) => {
  // Chart options
  const options = {
    chart: {
      type: 'pie',
    },
    title: {
      text: 'Diagnostic Drilldown Pie Chart',
    },
    plotOptions: {
      series: {
        dataLabels: {
          enabled: true,
          format:
            '{point.name}: {point.y:.2f}%</b><br/>Procfee: ${point.procfee}',
        },
      },
    },
    tooltip: {
      pointFormat:
        '{series.name}: <b>{point.y:.2f}%</b><br/>Procfee: ${point.procfee}',
    },
    series: [
      {
        name: 'Services',
        colorByPoint: true,
        allowPointSelect: true,
        cursor: 'pointer',
        dataLabels: [
          {
            enabled: true,
            distance: 10,
            format: ' {point.name}',
          },
          {
            enabled: true,
            distance: -40,
            format: '{point.percentage:.1f}%',
            style: {
              fontSize: '1.2em',
              textOutline: 'none',
              opacity: 0.7,
            },
            filter: {
              operator: '>',
              property: 'percentage',
              value: 10,
            },
          },
        ],
        showInLegend: true,
        data: graphData?.map((item) => ({
          name: item.serviceType,
          y: item.chartsData.reduce(
            (sum, data) => sum + parseFloat(data.percentage),
            0
          ),
          drilldown: item.serviceType,
        })),
      },
    ],
    drilldown: {
      series: graphData?.map((item) => ({
        name: item.serviceType,
        id: item.serviceType,
        data: item.chartsData?.map((data) => ({
          name: data.procCode,
          y: parseFloat(data.percentage),
          procfee: data.procfee,
        })),
      })),
    },
    legend: {
      align: 'center',
      verticalAlign: 'bottom',
      layout: 'horizontal',
      x: 0,
      y: 0,
    },
  };

  useEffect(() => {
    // Update the chart when the component mounts
    Highcharts.chart('drilldown-chart', options);
  }, [options]);

  return (
    <>
      {loading ? (
        <div className='mt-0' style={{ width: '100%' }}>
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
        <div id='drilldown-chart'>
          <HighchartsReact highcharts={Highcharts} options={options} />
        </div>
      )}
    </>
  );
};

export default DrilldownPieChart;
