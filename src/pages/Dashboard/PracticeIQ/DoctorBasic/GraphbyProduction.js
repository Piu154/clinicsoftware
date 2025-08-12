import React, { useState } from "react";
import { useSelector } from "react-redux";
import { LoadingOutlined } from "@ant-design/icons";
import { FaChartBar, FaChartLine, FaChartPie } from "react-icons/fa";
import { Dropdown, DropdownButton } from "react-bootstrap";
import { Spin } from "antd";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { Button } from "react-bootstrap";

const GraphbyProduction = ({ isMultiGraph, providerNames, isSameDate }) => {
  const { doctorDashBoard, isLoadingdoctorDashBoard } = useSelector(
    (state) => state.doctorSlice
  );
  const [isPieChart, setIsPieChart] = useState(false);
  const [showAverageLine, setShowAverageLine] = useState(false);
  const [showTrendLine, setShowTrendLine] = useState(false);
  const [showDeviationLine, setShowDeviationLine] = useState(false);

  const calculateAverage = (data) => {
    const total = data.reduce((sum, item) => sum + item.total, 0);
    return total / data.length;
  };

  const averageValue = calculateAverage(
    doctorDashBoard?.map((item) => ({
      total: item.total,
    }))
  );
  // console.log('doctorDashBoard', doctorDashBoard);
  const getDeviationLine = (trendline) => {
    return trendline?.map(([x, y]) => [x, y - averageValue]);
  };

  function getTrendLine(data) {
    const n = data.length;
    let sumX = 0,
      sumY = 0,
      sumXY = 0,
      sumX2 = 0;

    for (let i = 0; i < n; i++) {
      const [x, y] = data[i];
      sumX += x;
      sumY += y;
      sumXY += x * y;
      sumX2 += x ** 2;
    }

    const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX ** 2);
    const intercept = (sumY - slope * sumX) / n;

    const trendline = [];
    const minX = Math.min(...data?.map(([x]) => x));
    const maxX = Math.max(...data?.map(([x]) => x));

    trendline.push([minX, minX * slope + intercept]);
    trendline.push([maxX, maxX * slope + intercept]);

    return trendline;
  }

  const handleNoneToggle = () => {
    setShowAverageLine(false);
    setShowTrendLine(false);
    setShowDeviationLine(false);
  };

  const handleAverageToggle = () => {
    setShowAverageLine(!showAverageLine);
    setShowTrendLine(false);
    setShowDeviationLine(false);
  };

  const handleDeviationToggle = () => {
    setShowDeviationLine(!showDeviationLine);
    setShowTrendLine(false);
    setShowAverageLine(false);
  };

  const handleTrendToggle = () => {
    setShowTrendLine(!showTrendLine);
    setShowAverageLine(false);
    setShowDeviationLine(false);
  };

  const chartOptions = {
    chart: {
      type: isPieChart ? "pie" : "column",
      height: isPieChart ? (isMultiGraph ? 280 : 360) : 400,
    },
    title: {
      text: isPieChart
        ? "Collection Data Overview (Pie)"
        : "Collection Data Overview (Column)",
    },
    xAxis: {
      categories: providerNames,
      title: {
        text: "",
      },
      lineColor: "#000000",
      lineWidth: isPieChart ? 0 : 1,
      tickWidth: isPieChart ? 0 : 1,
      tickColor: "#000000",
      labels: {
        style: {
          fontSize: isMultiGraph ? "7px" : "12px", // Smaller font size for multi graph
        },
      },
      min: 0,
    },
    yAxis: {
      title: {
        text: isSameDate ? "" : "Total",
        style: {
          fontWeight: "bold",
        },
      },
      lineColor: "#000000",
      lineWidth: isPieChart ? 0 : 1,
      tickWidth: isPieChart ? 0 : 1,
      tickColor: "#000000",
      gridLineWidth: 0,
      labels: {
        formatter: function () {
          return `$${this.value.toFixed()}`;
        },
      },
      min: 0,
    },
    series: isPieChart
      ? [
          {
            name: "Provider",
            data:
              doctorDashBoard && doctorDashBoard.length > 0
                ? doctorDashBoard?.map((item) => ({
                    name: item.providerName,
                    y: item.total,
                  }))
                : [{ name: "No Data", y: 0 }],
            dataLabels: {
              enabled: true,
              format: "{point.name}",
              style: {
                fontSize: isMultiGraph ? "7px" : "12px", // Smaller font size for labels in multi graph
              },
              distance: 10, // Reduce the distance of the label from the slice
              connectorPadding: 5, // Shorten the connector line
              connectorWidth: 1, // You can adjust the thickness of the line if needed
            },
          },
        ]
      : [
          {
            name: "Provider",
            data:
              doctorDashBoard && doctorDashBoard.length > 0
                ? doctorDashBoard?.map((item) =>
                    item.total === 0 ? null : item.total
                  )
                : [0],
          },
          ...(showTrendLine
            ? [
                {
                  name: "Trend Line",
                  type: "line",
                  data: getTrendLine(
                    doctorDashBoard?.map((item, index) => [index, item.total])
                  ),
                  dashStyle: "shortdash",
                  color: "#0B5ED7",
                  marker: { enabled: false },
                  enableMouseTracking: false,
                },
              ]
            : []),
          ...(showAverageLine
            ? [
                {
                  name: "Average Line",
                  type: "line",
                  data: [
                    [0, averageValue],
                    [doctorDashBoard.length - 1, averageValue],
                  ],
                  color: "#0B5ED7",
                  dashStyle: "shortdash",
                  marker: { enabled: false },
                  enableMouseTracking: false,
                },
              ]
            : []),
          ...(showDeviationLine
            ? [
                {
                  name: "Overlay",
                  type: "line",
                  data: getDeviationLine(
                    getTrendLine(
                      doctorDashBoard?.map((item, index) => [index, item.total])
                    )
                  ),
                  color: "#0B5ED7",
                  dashStyle: "shortdash",
                  marker: { enabled: false },
                  enableMouseTracking: false,
                },
              ]
            : []),
        ],
    tooltip: {
      useHTML: true,
      formatter: function () {
        const index = this.point.index;
        const providerName = doctorDashBoard[index]?.providerName;
        const total = doctorDashBoard[index]?.total;

        return `
             <div style="min-width: 150px; padding: 5px;">
               <div style="display: flex; align-items: center">
                 <span style="color: blue; font-size: 14px; font-weight: bold">
                   Provider:
                 </span>
                 <span style="font-size: 13px; font-weight: 600"> ${providerName} </span>
               </div>
               <br />
               <span style="color: green; font-size: 14px; font-weight: bold">Total:</span>
               <span style="font-size: 13px; font-weight: 600">$${total.toFixed(
                 2
               )}</span>
             </div>
           `;
      },
    },
    plotOptions: {
      pie: {
        size: isMultiGraph ? "88%" : "85%", // Adjust this value to make the radius smaller
        dataLabels: {
          enabled: true,
          format: "{point.name}",
          style: {
            fontSize: isMultiGraph ? "8px" : "12px", // Smaller font size for labels in multi graph
          },
          distance: 1, // Reduce the distance of the label from the slice
          connectorPadding: 20, // Shorten the connector line
          connectorWidth: 1, // You can adjust the thickness of the line if needed
        },
      },
      column: {
        color: "#2788D4",
        dataLabels: {
          enabled: true,
          formatter: function () {
            return `$${this.y.toFixed()}`;
          },
          style: {
            fontSize: isMultiGraph ? "8px" : "12px", // Smaller font size for data labels in multi graph
          },
        },
      },
    },
  };

  return (
    <>
      <div>
        <div style={{ textAlign: "center" }}>
          <h4 style={{ fontSize: isMultiGraph ? "16px" : "24px" }}>
            Production by Provider
          </h4>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "end",
          marginBottom: "10px",
          marginRight: "15px",
        }}
      >
        <DropdownButton
          id="dropdown-basic-button"
          title={<FaChartLine />}
          disabled={isPieChart}
          style={{ backgroundColor: isPieChart ? "#ffffff" : "#0B5ED7" }}
        >
          <Dropdown.Item onClick={handleAverageToggle}>
            {showAverageLine ? " Average Line" : " Average Line"}
          </Dropdown.Item>
          <Dropdown.Item onClick={handleTrendToggle}>
            {showTrendLine ? "Trend Line" : " Trend Line"}
          </Dropdown.Item>
          <Dropdown.Item onClick={handleDeviationToggle}>
            {showDeviationLine ? "Overlay" : "Overlay"}
          </Dropdown.Item>
          <Dropdown.Item onClick={handleNoneToggle}>
            {!showAverageLine && !showTrendLine && !showDeviationLine
              ? "None"
              : "None"}
          </Dropdown.Item>
        </DropdownButton>
        <Button onClick={() => setIsPieChart(!isPieChart)}>
          {isPieChart ? <FaChartBar /> : <FaChartPie />}
        </Button>
      </div>
      <div
        style={{
          width: "100%",
          height: "400px",
        }}
      >
        {isLoadingdoctorDashBoard ? (
          <div
            className="mt-0"
            style={{
              height: "100%",
              width: "100%",
              margin: "auto",
              alignItems: "center",
              display: "flex",
              justifyContent: "center",
              color: "red",
            }}
          >
            <Spin
              indicator={
                <LoadingOutlined
                  style={{
                    fontSize: 48,
                  }}
                  spin
                />
              }
            />
          </div>
        ) : (
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        )}
      </div>
    </>
  );
};

export default GraphbyProduction;
