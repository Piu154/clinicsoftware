import React, { useState, useEffect } from "react";
import { Select, Dropdown, Menu, Popover, Progress, Tooltip } from "antd";
import { Container, Row, Col, Card, ProgressBar } from "react-bootstrap";
import FilterDashboard from "../../dashboardHome/FilterDashboard";
import { BsThreeDots } from "react-icons/bs";
import Highcharts from "highcharts";
import { FaChartPie, FaChartBar } from "react-icons/fa";
import { FaArrowTurnDown } from "react-icons/fa6";
import { RxCross2 } from "react-icons/rx";
import { FaArrowUp } from "react-icons/fa6";
import { FaArrowDown } from "react-icons/fa6";
import { TiArrowSortedDown } from "react-icons/ti";
import { TiArrowSortedUp } from "react-icons/ti";
import Analythics2Chart from "../../../../UI/Chart/analythics2Chart";
import AnalyticsChart3 from "../../../../UI/Chart/analyticsChart3";
import AnalyticsChart4 from "../../../../UI/Chart/analyticsChart4";
import AnalyticsChart5 from "../../../../UI/Chart/anlyticsChart5";
const Analytics2 = () => {
  const { Option } = Select;
  const [isPieChart, setIsPieChart] = useState(true); // State to toggle between pie and bar chart

  const filterDateChange = (value) => {
    // console.log('Filter Date Changed:', value);
  };

  const CompareChange = (value) => {
    // console.log('Compare Changed:', value);
  };

  const filterDate = [
    { dateName: "Today" },
    { dateName: "Yesterday" },
    { dateName: "Last Work Day" },
    { dateName: "Month-to-date" },
    { dateName: "Current Month" },
    { dateName: "Current Week" },
    { dateName: "Current Year" },
  ];

  const filterCompare = [
    { dateName: "None" },
    { dateName: "Auto" },
    { dateName: "This Day Last Month" },
    { dateName: "This Day Last Week" },
    { dateName: "Last Work Day" },
  ];

  useEffect(() => {
    if (isPieChart) {
      Highcharts.chart("chart-container", {
        chart: {
          type: "pie",
          events: {
            load: function () {
              const chart = this;
              const centerX = chart.plotWidth / 2 + chart.plotLeft;
              const centerY = chart.plotHeight / 2 + chart.plotTop;

              // Add central text
              chart.centralText = chart.renderer
                .text("7949", centerX, centerY)
                .css({
                  color: "#000",
                  fontSize: "14px",
                  fontWeight: "bold",
                  textAlign: "center",
                  cursor: "pointer",
                })
                .attr({
                  align: "center",
                  zIndex: 5,
                })
                .add();

              const bbox = chart.centralText.getBBox();
              chart.centralText.attr({
                x: centerX - bbox.width / 8,
                y: centerY + bbox.height / 4,
              });

              const tooltip = document.createElement("div");
              tooltip.style.position = "absolute";
              tooltip.style.pointerEvents = "none";
              tooltip.style.backgroundColor = "#fff";
              tooltip.style.border = "1px solid #ccc";
              tooltip.style.borderRadius = "4px";
              tooltip.style.padding = "5px";
              tooltip.style.boxShadow = "0px 0px 6px rgba(0,0,0,0.1)";
              tooltip.style.fontSize = "12px";
              tooltip.style.visibility = "hidden";
              tooltip.textContent = "7949";
              document.body.appendChild(tooltip);

              chart.centralText.element.addEventListener("mouseover", (e) => {
                tooltip.style.left = `${e.pageX + 10}px`;
                tooltip.style.top = `${e.pageY + 10}px`;
                tooltip.style.visibility = "visible";
              });

              chart.centralText.element.addEventListener("mouseout", () => {
                tooltip.style.visibility = "hidden";
              });
            },
          },
        },
        title: {
          text: null,
        },
        tooltip: {
          formatter: function () {
            return `<b>${this.key}:</b>  <b>${this.y}</b>`;
          },
        },
        plotOptions: {
          pie: {
            innerSize: "45%",
            borderWidth: 0,
            dataLabels: {
              enabled: true,
              format: "{point.y}",
              distance: -20,
              style: {
                fontSize: "10px",
                fontWeight: "bold",
                color: "#fff",
                textOutline: "none",
              },
              connectorWidth: 0,
            },
            startAngle: -90,
            endAngle: 270,
            states: {
              hover: {
                enabled: true,
                brightness: 0.1,
                halo: {
                  size: 10,
                },
              },
            },
          },
        },
        series: [
          {
            name: "Composition",
            colorByPoint: true,
            data: [
              {
                name: "Segment 2",
                y: 1826,
                color: "#e67e22",
                states: { hover: { color: "#8e22ad" } },
              },
              {
                name: "Segment 1",
                y: 816,
                color: "#d35400",
                states: { hover: { color: "#8e22ad" } },
              },
              {
                name: "Segment 3",
                y: 6406,
                color: "#aed6f1",
                states: { hover: { color: "#8e22ad" } },
              },
            ],
          },
        ],
      });
    } else {
      Highcharts.chart("chart-container", {
        chart: {
          type: "column",
        },
        title: {
          text: "Phone Volume",
          align: "left",
        },
        xAxis: {
          categories: [
            "2:00",
            "3:00",
            "4:00",
            "5:00",
            "7:00",
            "9:00",
            "11:00",
            "13",
            "15",
            "19",
            "21",
          ],
          gridLineWidth: 0,
          lineWidth: 1,
          lineColor: "#000",
        },
        yAxis: {
          min: 0,
          title: {
            text: null,
          },
          gridLineWidth: 0,
          lineWidth: 1,
          lineColor: "#000",
          tickInterval: 50,
          stackLabels: {
            enabled: false,
          },
        },
        legend: {
          enabled: true,
        },
        tooltip: {
          useHTML: true,
          shared: true,
          backgroundColor: "rgba(0, 0, 0, 0.95)",
          borderColor: "transparent",
          borderRadius: 8,
          formatter: function () {
            let total = this.points.reduce((sum, point) => sum + point.y, 0);

            // Get the date and format it correctly

            return `
              <div style="min-width: 180px; padding: 10px; border-radius: 8px; background-color: rgba(0, 0, 0, 0.85); color: #fff; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);">
                <div style="font-size: 14px; font-weight: bold; margin-bottom: 5px; text-align: center;">
               
                </div>
                <div style="font-size: 13px; margin-bottom: 5px; font-weight: 600; display: flex; justify-content: space-between;">
                  <span>Total:</span>
                  <span>${total}</span>
                </div>
                ${this.points
                  ?.map(
                    (point) => `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 4px; font-size: 13px;">
                      <span style="color: ${
                        point.series.color
                      }; font-weight: bold;">${point.series.name}</span>
                      <span>${point.y} (${((point.y / total) * 100).toFixed(
                      0
                    )}%)</span>
                    </div>
                  `
                  )
                  .join("")}
              </div>
            `;
          },
          style: {
            fontSize: "12px",
            color: "#fff",
          },
        },
        plotOptions: {
          column: {
            stacking: "normal",
            dataLabels: {
              enabled: true,
              style: {
                fontSize: "11px",
              },
            },
            states: {
              hover: {
                enabled: false,
              },
            },
          },
        },
        series: [
          {
            name: "Missed",
            data: [100, 90, 85, 100, 110, 120, 115],
            color: "#FF7F50",
          },
          {
            name: "Outgoing",
            data: [220, 150, 140, 660, 150, 360, 110],
            color: "#ff4500",
          },
          {
            name: "Received",
            data: [50, 60, 80, 40, 50, 40, 60],
            color: "#87CEEB",
          },
        ],
      });
    }
  }, [isPieChart]);

  const toggleChart = () => {
    setIsPieChart(!isPieChart);
  };
  const menu = (
    <Menu>
      <Menu.Item key="1">
        <TiArrowSortedDown className="gap-2" style={{ fontSize: "25px" }} />
        Call Type
      </Menu.Item>
      <Menu.Item key="1">
        <TiArrowSortedUp className="gap-2" style={{ fontSize: "25px" }} />
        Line
      </Menu.Item>
    </Menu>
  );
  return (
    <Container className="dashboard_section mt-2">
      <div className="filter_dashboard_left_side d-flex align-items-center mb-2">
        <div className="mr-2" style={{ marginBottom: "9px" }}>
          <Select className="" onChange={filterDateChange} placeholder="Today">
            {filterDate?.map((item, index) => (
              <Option key={index} value={item.dateName}>
                {item.dateName}
              </Option>
            ))}
          </Select>
        </div>
        <div className="mx-2">
          <FilterDashboard />
        </div>
        <div className="mx-2" style={{ marginBottom: "9px" }}>
          <Select
            className=""
            onChange={CompareChange}
            placeholder="Compare to"
          >
            {filterCompare?.map((item, index) => (
              <Option key={index} value={item.dateName}>
                {item.dateName}
              </Option>
            ))}
          </Select>
        </div>
      </div>
      <Card className="mt-3 p-3 rounded_md shadow-md">
        <Row>
          <Col>
            <div className="d-flex align-items-center justify-content-between">
              <div>
                <h6 className="text-secondary">Phone Volume</h6>
              </div>
              <div className="d-flex align-items-center gap-3">
                <Dropdown overlay={menu} trigger={["click"]}>
                  <Tooltip placement="top" title="Drilldown order">
                    <FaArrowTurnDown
                      style={{
                        fontSize: "17px",
                        cursor: "pointer",
                      }}
                    />
                  </Tooltip>
                </Dropdown>

                {/* Chart Toggle Icon */}
                {isPieChart ? (
                  <Tooltip placement="top" title="Show as pie chart">
                    <FaChartPie
                      onClick={toggleChart}
                      style={{ cursor: "pointer" }}
                    />
                  </Tooltip>
                ) : (
                  <Tooltip placement="top" title="Show as bar chart">
                    <FaChartBar
                      onClick={toggleChart}
                      style={{ cursor: "pointer" }}
                    />
                  </Tooltip>
                )}
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Add to Home Page</span>, key: "0" },
                        { label: <span>Show data</span>, key: "1" },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors ms-auto" />
                </Dropdown>
              </div>
            </div>
          </Col>
        </Row>
        <Row className="my-3">
          <div
            className="d-flex align-items-start justify-content-between"
            style={{ gap: "20px", width: "100%" }}
          >
            {/* Left Chart Container */}
            <div
              id="chart-container"
              style={{ flex: 1, height: "200px", marginRight: "20px" }}
            />

            {/* Right Input and Legend Section */}
            <div style={{ flex: "0 0 230px" }}>
              {/* Input Box */}
              <input
                className="filter_search border-0 px-2 py-1 rounded_md"
                type="text"
                placeholder="Call type"
                style={{
                  width: "230px",
                  marginBottom: "15px",
                  display: "block",
                }}
              />

              {/* Buttons Section */}
              <div
                className="d-flex align-items-center "
                style={{ gap: "10px", marginBottom: "15px" }}
              >
                <button
                  className="btn btn-dark d-flex align-items-center justify-content-center rounded-circle p-0"
                  style={{
                    width: "25px",
                    height: "25px",
                  }}
                >
                  <RxCross2 size={12} />
                </button>

                <button
                  className="btn btn-dark d-flex align-items-center justify-content-center rounded-circle p-0"
                  style={{
                    width: "25px",
                    height: "25px",
                  }}
                >
                  <i className="fas fa-check" style={{ fontSize: "16px" }}></i>
                </button>

                <button
                  className="btn btn-dark d-flex align-items-center justify-content-center rounded-circle p-0"
                  style={{
                    width: "25px",
                    height: "25px",
                  }}
                >
                  <FaArrowUp size={12} />
                </button>

                <button
                  className="btn btn-dark d-flex align-items-center justify-content-center rounded-circle p-0"
                  style={{
                    width: "25px",
                    height: "25px",
                  }}
                >
                  <FaArrowDown size={12} />
                </button>
              </div>

              {/* Legend Section */}
              <div>
                <div className="d-flex align-items-center mb-2">
                  <input type="checkbox" className="me-2" readOnly />
                  <span>Missed</span>
                  <div
                    style={{
                      backgroundColor: "#ADD8E6",
                      width: "20px",
                      height: "20px",
                      marginLeft: "auto",
                    }}
                  ></div>
                </div>
                <div className="d-flex align-items-center mb-2">
                  <input type="checkbox" className="me-2" readOnly />
                  <span>other</span>
                  <div
                    style={{
                      backgroundColor: "#ADD8E6",
                      width: "20px",
                      height: "20px",
                      marginLeft: "auto",
                    }}
                  ></div>
                </div>
                <div className="d-flex align-items-center mb-2">
                  <input type="checkbox" className="me-2" readOnly />
                  <span>Outgoing</span>
                  <div
                    style={{
                      backgroundColor: "#FF7F50",
                      width: "20px",
                      height: "20px",
                      marginLeft: "auto",
                    }}
                  ></div>
                </div>
                <div className="d-flex align-items-center">
                  <input type="checkbox" className="me-2" readOnly />
                  <span>Received</span>
                  <div
                    style={{
                      backgroundColor: "#FF4500",
                      width: "20px",
                      height: "20px",
                      marginLeft: "auto",
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </Row>
      </Card>

      <Analythics2Chart />
      <Row>
        <Col xs={12} md={6}>
          <AnalyticsChart3 />
        </Col>
        <Col xs={12} md={6}>
          <AnalyticsChart4 />
        </Col>
      </Row>
      <AnalyticsChart5 />
    </Container>
  );
};

export default Analytics2;
