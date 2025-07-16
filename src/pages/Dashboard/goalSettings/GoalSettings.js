import { Select } from "antd";
import React, { useContext, useEffect, useState } from "react";
import { Container, Table, Form, Button, Card } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import YearPicker from "react-year-picker";
import {
  addGoal,
  fetchGoal,
} from "../../../redux/GoalSettingsSlice/GoalSettingsSlice";
import { toast } from "react-toastify";
import Skeleton from "react-loading-skeleton";
// import { Select } from "antd";
// import DatePicker from "react-datepicker";
import { DatePicker } from "antd";
import dayjs from "dayjs";
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const GoalSettings = () => {
  const [selectedYear, setSelectedYear] = useState(dayjs().year());

  const { clinics } = useSelector((state) => state.clinics);
  const { goalShowData, isLoadingGoal } = useSelector(
    (state) => state.goalSettingsSlices
  );
  const [loading, setIsLoading] = useState(false);
  const {
    clinicId,
    inputFields,
    setInputFields,
    setClinicId,
    startDate,
    endDate,
  } = useContext(Context);
  const [selectedClinic, setSelectedClinic] = useState(clinicId);
  const dispatch = useDispatch();
  const options = [
    ...(clinics?.map((el) => ({
      value: el?.id,
      label: el?.clinicName,
    })) || []),
  ];
  const [goals, setGoals] = useState(
    months.map((month) => ({
      month,
      npAdded: "",
      npSeen: "",
      production: "",
      collections: "",
    }))
  );

  const getDaysInMonth = (monthIndex, year) => {
    return dayjs(`${year}-${monthIndex + 1}`, "YYYY-M").daysInMonth();
  };

  useEffect(() => {
    if (!inputFields) return;

    const selectedClinicObj = clinics.find((el) => el?.id === inputFields);

    if (selectedClinicObj) {
      setSelectedClinic(selectedClinicObj.id);
    }
  }, [inputFields, clinics]);

  const handleChange = (value) => {
    setSelectedClinic(value);
    // console.log("selectedClinic", selectedClinic);
  };
  useEffect(() => {
    dispatch(fetchGoal({ inputFields, selectedYear }));
  }, [inputFields, selectedYear]);

  useEffect(() => {
    if (goalShowData?.length) {
      const updatedGoals = months.map((month, index) => {
        const goalData = goalShowData.find((g) => g.month === index + 1);
        return {
          month,
          monthDays: goalData?.monthDays || "",
          npAdded: goalData?.npAdded || "",
          npSeen: goalData?.npSeen || "",
          production: goalData?.production || "",
          collections: goalData?.collections || "",
        };
      });
      setGoals(updatedGoals);
    } else {
      // Reset to empty state when no data is returned
      setGoals(
        months.map((month) => ({
          month,
          monthDays: "",
          npAdded: "",
          npSeen: "",
          production: "",
          collections: "",
        }))
      );
    }
  }, [goalShowData]);

  const handleSave = async () => {
    setIsLoading(true);

    const savePromises = goals.map((goal, index) => {
      if (
        goal?.monthDays !== "" ||
        goal.npAdded !== "" ||
        goal.npSeen !== "" ||
        goal.production !== "" ||
        goal.collections !== ""
      ) {
        const payload = {
          clinicId: clinicId || 0,
          year: selectedYear,
          month: index + 1,
          startDate: startDate,
          endDate: endDate,
          monthDays: goal?.monthDays || 0,
          npAdded: Number(goal?.npAdded) || 0,
          npSeen: Number(goal?.npSeen) || 0,
          production: Number(goal?.production) || 0,
          collections: Number(goal?.collections) || 0,
          Id: 0,
        };

        return dispatch(addGoal(payload)).unwrap();
      }

      return null;
    });

    try {
      await Promise.all(savePromises.filter(Boolean));
      toast.success("Data saved successfully", {
        position: "top-right",
      });

      await dispatch(fetchGoal({ inputFields, selectedYear }));
    } catch (error) {
      toast.error("Something went wrong while saving", {
        position: "top-right",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangeTable = (index, field, value) => {
    const updatedGoals = [...goals];
    if (field === "monthDays") {
      const maxDays = getDaysInMonth(index, selectedYear);
      if (Number(value) > maxDays) {
        toast.error(`Days in ${months[index]} cannot exceed ${maxDays}`, {
          position: "top-right",
        });
        return;
      }
    }
    updatedGoals[index][field] = value;
    setGoals(updatedGoals);
  };

  return (
    <Container className="mt-4">
      <div className="responsive-goal-header">
        <div className="d-flex flex-wrap align-items-center justify-content-between">
          <div className="d-flex ms-auto flex-wrap align-items-center gap-3">
            <div className="d-flex align-items-center gap-2 mb-3">
              <label
                style={{ fontWeight: "bold", marginBottom: 0, color: "#555" }}
              >
                Select Year
              </label>

              <DatePicker
                picker="year"
                value={dayjs().year(selectedYear)}
                onChange={(date) => {
                  if (dayjs.isDayjs(date)) {
                    setSelectedYear(date.year());
                  }
                }}
                style={{
                  width: 200,
                  height: 38,
                  borderRadius: "25px",
                  fontWeight: "500",
                  fontSize: "14px",
                  borderColor: "#ced4da",
                  boxShadow: "none",
                }}
                dropdownClassName="custom-year-dropdown"
              />
            </div>

            <div className="filter-item mb-3">
              <Form.Group>
                <Form.Label style={{ marginRight: "9px" }}>
                  Select Clinic
                </Form.Label>
                <Select
                  defaultValue={inputFields}
                  value={selectedClinic}
                  style={{ width: "310px" }}
                  onChange={handleChange}
                  options={options}
                  dropdownClassName="custom-dropdown"
                  dropdownStyle={{ width: "210px" }}
                  popupMatchSelectWidth={false}
                />
              </Form.Group>
            </div>
          </div>
        </div>

        <h5 className="goal-settings-heading" style={{ marginTop: "-55px" }}>
          Goal Settings
        </h5>
      </div>

      {isLoadingGoal ? (
        <div style={{ height: "75vh", width: "100%" }}>
          <Skeleton count={20} height={30} />
        </div>
      ) : (
        <div style={{ borderRadius: "18px", overflow: "hidden" }}>
          <Card className="mt-3 p-3 rounded_md shadow-md dataSync_card">
            <div className="goal-table-wrapper">
              <div className="goal-table-head-scroll-wrapper">
                <Table bordered className="goal-table-head mb-0">
                  <thead className="table_goal">
                    <tr>
                      {[
                        "Month",
                        "Days",
                        "NP Added",
                        "NP Seen",
                        "Production",
                        "Collections",
                      ].map((label, idx) => (
                        <th key={idx}>{label}</th>
                      ))}
                    </tr>
                  </thead>
                </Table>
              </div>

              {/* Header Table */}

              {/* Scrollable Body */}
              <div className="goal-table-body-scroll-wrapper">
                <div className="goal-table-body-wrapper">
                  <Table bordered className="goal-table-body mb-0">
                    <tbody>
                      {goals.map((goal, index) => {
                        const currentYear = dayjs().year();
                        const currentMonth = dayjs().month();
                        const isPastMonth =
                          selectedYear < currentYear ||
                          (selectedYear === currentYear &&
                            index < currentMonth);

                        return (
                          <tr key={goal.month} className="goal_month">
                            <td
                              style={{ fontWeight: "500", width: "189px" }}
                              className="goal_month"
                            >
                              {goal.month}
                            </td>
                            <td
                              style={{ width: "189px" }}
                              className="goal_month"
                            >
                              <Form.Control
                                type="text"
                                value={goal.monthDays}
                                max={getDaysInMonth(index, selectedYear)}
                                onChange={(e) =>
                                  handleChangeTable(
                                    index,
                                    "monthDays",
                                    e.target.value
                                  )
                                }
                                disabled={isPastMonth}
                              />
                            </td>
                            <td
                              style={{ width: "189px" }}
                              className="goal_month"
                            >
                              <Form.Control
                                type="text"
                                value={goal.npAdded}
                                onChange={(e) =>
                                  handleChangeTable(
                                    index,
                                    "npAdded",
                                    e.target.value
                                  )
                                }
                                disabled={isPastMonth}
                              />
                            </td>
                            <td
                              style={{ width: "189px" }}
                              className="goal_month"
                            >
                              <Form.Control
                                type="text"
                                value={goal.npSeen}
                                onChange={(e) =>
                                  handleChangeTable(
                                    index,
                                    "npSeen",
                                    e.target.value
                                  )
                                }
                                disabled={isPastMonth}
                              />
                            </td>
                            <td
                              style={{ width: "189px" }}
                              className="goal_month"
                            >
                              <Form.Control
                                type="text"
                                value={goal.production}
                                onChange={(e) =>
                                  handleChangeTable(
                                    index,
                                    "production",
                                    e.target.value
                                  )
                                }
                                disabled={isPastMonth}
                              />
                            </td>
                            <td className="goal_month">
                              <Form.Control
                                type="text"
                                value={goal.collections}
                                onChange={(e) =>
                                  handleChangeTable(
                                    index,
                                    "collections",
                                    e.target.value
                                  )
                                }
                                disabled={isPastMonth}
                              />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </Table>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      <div
        className="d-flex justify-content-end"
        style={{ marginTop: "10px", marginBottom: "10px" }}
      >
        <Button variant="primary" onClick={handleSave} disabled={loading}>
          {loading ? "Saving..." : "Save"}
        </Button>
      </div>
    </Container>
  );
};

export default GoalSettings;
