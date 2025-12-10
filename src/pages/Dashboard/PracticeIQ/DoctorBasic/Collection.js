import React, { useCallback, useContext, useEffect } from "react";
import { Button, Modal } from "react-bootstrap";
import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaFileDownload } from "react-icons/fa";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import Grid from "../../../../components/common/ModalGrid";
import { fetchcollections } from "../../../../redux/CollectionSlice/CollectionSlice";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { Spin } from "antd";
import { FaChartPie, FaChartBar, FaChartLine } from "react-icons/fa";
import { Dropdown, DropdownButton } from "react-bootstrap";
import { LoadingOutlined } from "@ant-design/icons";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";
const Collectioin = ({ collectionOpen, setcollectionOpen }) => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState([]);
  const { inputFieldsValue, inputFields, startDate, endDate } =
    useContext(Context);

  const {
    colectionData,
    isLoadingcollectionData,
    colectionGraphData,
    collectionGraphLoading,
  } = useSelector((state) => state.collection);

  const [isPieChart, setIsPieChart] = useState(false); // State to toggle between pie and column chart
  const [showAverageLine, setShowAverageLine] = useState(false);
  const [showTrendLine, setShowTrendLine] = useState(false);
  useEffect(() => {
    if (collectionOpen) {
      dispatch(
        audittrial({
          clinicId: inputFields, // if you need clinic id
          comment: `Details of Collection (Allocated) on Doctor page for ${startDate} to ${endDate}`,
        })
      );
    }
  }, [startDate, endDate, inputFields, collectionOpen]);

  const [columnDefs] = useState([
    {
      headerName: "Provider Name",
      field: "providerName",
      width: 80,
      minWidth: 90,
      cellRenderer: function (params) {
        return <p className=" ">{params.value}</p>;
      },
    },
    {
      headerName: "Total Sum",
      field: "totalSum",
      width: 110,
      minWidth: 120,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {params.value?.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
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
    setRowData(colectionData);
  };

  const handleClose = () => {
    setcollectionOpen(false);
    setShowAverageLine(false);
    setShowTrendLine(false);
  };
  const calculateAverage = (data) => {
    const total = data.reduce((sum, item) => sum + item.totalSum, 0);
    return total / data.length;
  };

  const averageValue = calculateAverage(
    colectionGraphData?.map((item) => ({ totalSum: item.totalSum }))
  );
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

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Collection Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} Collection.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);
  ///////////
  const handleNoneToggle = () => {
    setShowAverageLine(false);
    setShowTrendLine(false);
  };

  const handleAverageToggle = () => {
    setShowAverageLine(!showAverageLine);
    setShowTrendLine(false);
  };

  const handleTrendToggle = () => {
    setShowTrendLine(!showTrendLine);
    setShowAverageLine(false);
  };

  // Chart options: switch between pie and column based on `isPieChart`
  const chartOptions = {
    chart: {
      type: isPieChart ? "pie" : "column", // Toggle between pie and column
      height: isPieChart ? 360 : 400, // Set a smaller height for the pie chart
    },
    title: {
      text: isPieChart
        ? "Collection Data Overview (Pie)"
        : "Collection Data Overview (Column)",
    },
    xAxis: !isPieChart && {
      categories:
        colectionGraphData && colectionGraphData.length > 0
          ? colectionGraphData?.map((item, index, arr) => {
              const date = new Date(item.date);
              const month = date.toLocaleString("en-US", { month: "short" });
              const dayName = date.toLocaleString("en-US", {
                weekday: "short",
              });
              const day = String(date.getDate()).padStart(2, "0");
              if (index === 0) {
                return `${month} ${dayName} ${day}`;
              }
              const prevDate = new Date(arr[index - 1].date);
              if (prevDate.getMonth() !== date.getMonth()) {
                return `${month} ${dayName} ${day}`;
              }
              return `${dayName} ${day}`;
            })
          : ["No data available"],
      title: {
        text: "",
      },
      lineColor: "#000000", // Color of the x-axis line
      lineWidth: 1, // Width of the x-axis line
      tickWidth: 1, // Width of the tick marks
      tickColor: "#000000", // Color of the tick marks
      labels: {
        style: {
          fontSize: "12px",
        },
      },
      min: 0,
      tickInterval: 2, // Show every day, including weekends
    },
    yAxis: !isPieChart && [
      {
        title: {
          text: "Total Sum",
          style: {
            fontWeight: "bold", // Make the text bold
          },
        },
        lineColor: "#000000",
        lineWidth: 1,
        tickWidth: 1,
        tickColor: "#000000",
        gridLineWidth: 0, // Remove grid lines on y-axis
        labels: {
          formatter: function () {
            return `$${this.value.toFixed()}`;
          },
        },
        min: 0,
      },
      // {
      //   title: {
      //     text: 'Total Sum (Right)', // Optional: change or remove this title
      //   },
      //   // opposite: true, // Position the second y-axis on the right side

      //   labels: {
      //     formatter: function () {
      //       return `$${this.value.toFixed(2)}`;
      //     },
      //   },
      // },
    ],
    series: isPieChart
      ? [
          {
            name: "Total Sum",
            data:
              colectionGraphData && colectionGraphData.length > 0
                ? colectionGraphData?.map((item) => ({
                    name: item.providerName,
                    y: item.totalSum,
                  }))
                : [{ name: "No Data", y: 0 }],
          },
        ]
      : [
          {
            name: "Total Sum",
            data:
              colectionGraphData && colectionGraphData.length > 0
                ? colectionGraphData?.map((item) =>
                    item.totalSum === 0 ? null : item.totalSum
                  )
                : [0], // Fallback data
          },
          ...(showTrendLine
            ? [
                {
                  name: "Trend Line",
                  type: "line",
                  data: getTrendLine(
                    colectionGraphData?.map((item, index) => [
                      index,
                      item.totalSum,
                    ])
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
                    [colectionGraphData.length - 1, averageValue],
                  ],
                  dashStyle: "shortdash",
                  color: "#0B5ED7",
                  marker: { enabled: false },
                  enableMouseTracking: false,
                },
              ]
            : []),
        ],

    tooltip: {
      useHTML: true, // Enables HTML in the tooltip
      formatter: function () {
        const index = this.point.index; // Get the index of the point
        const date = new Date(colectionGraphData[index].date); // Get the date from the data

        // Manually format date as MM-DD-YYYY
        const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-based
        const day = String(date.getDate()).padStart(2, "0");
        const year = date.getFullYear();

        const formattedDate = `${month}-${day}-${year}`;

        return `
          <div style="min-width: 150px; padding: 5px">
              <div style="display: flex; align-items: center">
            <span style="color: blue; font-size: 14px; font-weight: bold">
              Date:
            </span>
            <div style="display: flex; align-items: center">
              <span style="font-size: 13px; font-weight: 600">${month} </span>
              <span style="font-size: 13px; font-weight: 600; margin-bottom: 4px" > -</span>
             
              <span style="font-size: 13px; font-weight: 600"> ${day} </span>
              <span style="font-size: 13px; font-weight: 600; margin-bottom: 4px"> -</span>
              <span style="font-size: 13px; font-weight: 600"> ${year} </span>
            </div>
          </div>
          <br />
          <span style="color: green; font-size: 14px; font-weight: bold">Total Sum:</span>
          <span style="font-size: 13px; font-weight: 600">$${this.y.toFixed()}</span>
          </div>
            `;
      },
    },
    plotOptions: {
      pie: {
        innerSize: "40%", // Turns it into a donut chart by setting an inner radius
        color: "#2788D4",
        dataLabels: {
          enabled: true,
          format: " ${point.y:.f}",
        },
      },
      column: {
        color: "#2788D4",
        dataLabels: {
          enabled: true,
          formatter: function () {
            return `$${this.y.toFixed()}`;
          },
        },
      },
    },
  };

  return (
    <>
      <Modal
        size="xl"
        show={collectionOpen}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title> Collection </Modal.Title>
        </Modal.Header>
        <div
          style={{ textAlign: "center", fontWeight: "500", fontSize: "20px" }}
        >
          Collection By Provider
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
            title={
              <>
                <FaChartLine />
              </>
            }
          >
            <Dropdown.Item onClick={handleAverageToggle}>
              {showAverageLine ? " Average Line" : " Average Line"}
            </Dropdown.Item>
            <Dropdown.Item onClick={handleTrendToggle}>
              {showTrendLine ? "Trend Line" : " Trend Line"}
            </Dropdown.Item>
            <Dropdown.Item onClick={handleNoneToggle}>
              {!showAverageLine && !showTrendLine ? "None" : "None"}
            </Dropdown.Item>
          </DropdownButton>
          {/* Button to toggle between pie and column chart */}
          <Button onClick={() => setIsPieChart(!isPieChart)}>
            {isPieChart ? <FaChartBar /> : <FaChartPie />}
          </Button>
        </div>

        <div style={{ width: "100%", height: "400px" }}>
          {collectionGraphLoading ? (
            <div
              className="mt-0"
              style={{
                height: "100%",
                width: "100%",
                margin: "auto",
                alignItems: "center",
                display: "flex",
                justifyContent: "center",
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

        <div className="d-flex justify-content-end mt-2 mr-3">
          {rowData && rowData.length > 0 && (
            <Button
              onClick={onBtnExport}
              className="d-flex exportBtn align-items-center "
            >
              Export
              <FaFileDownload className="mx-1" />
            </Button>
          )}
        </div>

        <Modal.Body className="mb-1 pt-0  ">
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
