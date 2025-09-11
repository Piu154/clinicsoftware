import React from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import Skeleton from "react-loading-skeleton";

const Grid = ({
  header,
  isLoading,
  onGridReady,
  columnDefs,
  rowData,
  gridRef,
  defaultColDef,
  gridOptions,
  createbtn,
  rowHeight,
  onSelectionChanged,
  suppressRowTransform,
  suppressRowClickSelection,
  context,
  suppressScrollOnNewData,
  // domLayout,
  // getRowHeight,
}) => {
  return (
    <div>
      <strong>{header}</strong>
      {isLoading ? (
        <div className="mt-0" style={{ height: "80vh", width: "100%" }}>
          {" "}
          <Skeleton
            count={12}
            style={{ height: "3rem" }}
            baseColor="#f7f7f7"
            highlightColor="#D4D4D8"
            width="100%"
          />
        </div>
      ) : (
        <div
          className="ag-theme-alpine mt-2"
          style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
        >
          <AgGridReact
            ref={gridRef}
            rowData={rowData}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            animateRows={true}
            rowSelection="multiple"
            onGridReady={onGridReady}
            enableBrowserTooltips={true}
            pagination={true}
            paginationPageSize={50}
            debounceVerticalScrollbar={true}
            rowHeight={rowHeight}
            onSelectionChanged={onSelectionChanged}
            suppressRowTransform={true}
            suppressRowClickSelection={true}
            // domLayout={domLayout} // ✅ pass down prop
            // getRowHeight={getRowHeight}
            {...gridOptions}
            context={context}
            suppressScrollOnNewData={true}

            // paginationAutoPageSize={true}
          />
        </div>
      )}
    </div>
  );
};

export default Grid;
