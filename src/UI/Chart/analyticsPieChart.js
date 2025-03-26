import React, { useRef, useEffect } from "react";
import Highcharts from "highcharts";

const AnalyticsPieChart = () => {
  const chartRef = useRef(null);

  const chartOptions = {
    chart: {
      type: "pie",
      backgroundColor: null,
      events: {
        load: function () {
          const chart = this;
          const centerX = chart.plotWidth / 2 + chart.plotLeft;
          const centerY = chart.plotHeight / 2 + chart.plotTop;

          // Add central text
          chart.centralText = chart.renderer
            .text("8385", centerX, centerY)
            .css({
              color: "#000",
              fontSize: "8px",
              fontWeight: "bold",
              textAlign: "center",
              cursor: "pointer", // Makes it interactive
            })
            .attr({
              align: "center",
              zIndex: 5, // Ensure it appears on top
            })
            .add();

          // Add a custom tooltip for the central text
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
          tooltip.textContent = "Total Value: 8385"; // Tooltip content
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
      text: null, // No title
    },
    tooltip: {
      formatter: function () {
        return `<b>${this.key}:</b>  <b>${this.y}</b>`;
      },
    },
    
    plotOptions: {
      pie: {
        innerSize: "45%", // Creates the donut effect
        allowPointSelect: true,
        cursor: "pointer",
        dataLabels: {
          enabled: true,
          format: "{point.y}",
          distance: -20,
          style: {
            fontSize: "8px",
            fontWeight: "bold",
            color: "#fff",
            textOutline: "none",
          },
        },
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
        name: "Categories",
        colorByPoint: true,
        data: [
          {
            name: "Received",
            y: 1720,
            color: "#e67e22",
            states: { hover: { color: "#8e22ad" } },
          },
          {
            name: "Missed",
            y: 5936,
            color: "#aed6f1",
            states: { hover: { color: "#8e22ad" } },
          },
          {
            name: "Other",
            y: 729,
            color: "#d35400",
            states: { hover: { color: "#8e22ad" } },
          },
        ],
      },
    ],
  };

  useEffect(() => {
    if (chartRef.current) {
      Highcharts.chart(chartRef.current, chartOptions);
    }
  }, [chartOptions]);

  return (
    <div
      ref={chartRef}
      className="d-flex align-items-center justify-content-center"
      style={{
        width: "150px",
        height: "150px",
      }}
    />
  );
};

export default AnalyticsPieChart;
