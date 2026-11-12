import moment from "moment-timezone";

export const TZ = "America/Menominee";
const F = "YYYY-MM-DD";
const tz = () => moment.tz(TZ);
const fmt2 = (a, b) => [a.format(F), b.format(F)];

export const PRESETS = {
  Today: () => fmt2(tz(), tz()),
  Yesterday: () => fmt2(tz().subtract(1, "day"), tz().subtract(1, "day")),
  "Month-to-Date": () => fmt2(tz().startOf("month"), tz()),
  "Current Month": () => fmt2(tz().startOf("month"), tz().endOf("month")),
  "Quarter-to-Date": () => fmt2(tz().startOf("quarter"), tz()),
  "Rest of the Month": () => fmt2(tz(), tz().endOf("month")),
  "Current Week": () => fmt2(tz().startOf("isoWeek"), tz().endOf("isoWeek")),
  "Current Year": () => fmt2(tz().startOf("year"), tz().endOf("year")),
  "Year-to-Date": () => fmt2(tz().startOf("year"), tz()),
  "Last Month-to-Date": () =>
    fmt2(tz().subtract(1, "month").startOf("month"), tz().subtract(1, "month")),
  "Last Month": () =>
    fmt2(
      tz().subtract(1, "month").startOf("month"),
      tz().subtract(1, "month").endOf("month"),
    ),
  "Last Year-to-Date": () =>
    fmt2(tz().subtract(1, "year").startOf("year"), tz().subtract(1, "year")),
  "Last Year": () =>
    fmt2(
      tz().subtract(1, "year").startOf("year"),
      tz().subtract(1, "year").endOf("year"),
    ),
  "Last Year This Month": () =>
    fmt2(
      tz().subtract(1, "year").startOf("month"),
      tz().subtract(1, "year").endOf("month"),
    ),
  "Last Year Month-to-Date": () =>
    fmt2(tz().subtract(1, "year").startOf("month"), tz().subtract(1, "year")),
  "Last 12 Complete Months": () =>
    fmt2(
      tz().subtract(12, "months").startOf("month"),
      tz().subtract(1, "month").endOf("month"),
    ),
  "Last 18 Complete Months": () =>
    fmt2(
      moment().subtract(18, "months").startOf("month"),
      moment().subtract(1, "month").endOf("month"),
    ),
  "Last 24 Complete Months": () =>
    fmt2(
      moment().subtract(24, "months").startOf("month"),
      moment().subtract(1, "month").endOf("month"),
    ),
  "Last Quarter": () =>
    fmt2(
      moment().subtract(1, "quarter").startOf("quarter"),
      moment().subtract(1, "quarter").endOf("quarter"),
    ),
  "Last Quarter to Date": () =>
    fmt2(
      moment().subtract(1, "quarter").startOf("quarter"),
      moment()
        .subtract(1, "quarter")
        .month(moment().month() % 3),
    ),
  "Last Year This Quarter": () =>
    fmt2(
      tz().subtract(1, "year").startOf("quarter"),
      tz().subtract(1, "year").endOf("quarter"),
    ),
  "Last Year Quarter-to-Date": () =>
    fmt2(
      moment().subtract(1, "year").startOf("quarter"),
      moment().subtract(1, "year"),
    ),
  "Last 30 Days": () => fmt2(moment().subtract(30, "days"), moment()),
  "Last 60 Days": () => fmt2(moment().subtract(60, "days"), moment()),
  "Last 90 Days": () => fmt2(moment().subtract(90, "days"), moment()),
  "Last 3 Months": () =>
    fmt2(
      moment().subtract(3, "months").startOf("month"),
      moment().endOf("month"),
    ),
  "Last 12 Months": () =>
    fmt2(
      moment().subtract(12, "months").startOf("month"),
      moment().endOf("month"),
    ),
  "Last 18 Months": () =>
    fmt2(
      moment().subtract(18, "months").startOf("month"),
      moment().endOf("month"),
    ),
  "Next Week": () =>
    fmt2(
      moment().add(1, "week").startOf("isoWeek"),
      moment().add(1, "week").endOf("isoWeek"),
    ),
  "Next Month": () =>
    fmt2(
      moment().add(1, "month").startOf("month"),
      moment().add(1, "month").endOf("month"),
    ),
};
