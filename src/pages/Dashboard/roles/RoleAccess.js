import React, { useState, useEffect } from "react";
import { AutoComplete, Card, Col, Input, Switch, Tooltip } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import { MdArrowDropDown, MdArrowDropUp } from "react-icons/md";
import Skeleton from "react-loading-skeleton";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";
import axiosInstance from "../../../helper/axiosInstance/axiosInstance";
import { Button, Row } from "react-bootstrap";
import { fetchRoleAccess } from "../../../redux/roleSlices/GetRolesSlice";

const Role = () => {
  const location = useLocation();
  const navigation = useNavigate();
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");
  const { accessRoles, accessIsLoading } = useSelector(
    (state) => state.rolesList
  );
  // console.log("accessRoles",accessRoles);
  const [expandAll, setExpandAll] = useState(false);
  const [isOpen, setIsOpen] = useState({});
  const [update, setUpdate] = useState(false);
  const [users, setUsers] = useState([]);
  const [call, seCall] = useState(null);
  const toggleAllDropdowns = (checked) => {
    let newState = {};
    users.forEach((user) => {
      newState[user.groupName] = checked;
    });
    setIsOpen(newState);
    setExpandAll(checked);
  };

  useEffect(() => {
    if (location?.state) {
      dispatch(fetchRoleAccess(location?.state.id));
    } else {
      roleView();
    }
  }, [location?.state]);

  const roleView = () => {
    navigation("/dashboard/roles");
  };

  const toggleOpen = (category) => {
    setIsOpen({
      ...isOpen,
      [category]: !isOpen[category],
    });
  };

  useEffect(() => {
    setUsers(accessRoles);
    // getRoleData()
  }, [accessRoles]);

  const changeAccess = () => {
    setUpdate(true);
    const finalValues = {
      RoleID: location?.state?.id,
      accessuser: users,
    };

    axiosInstance
      .post("/api/Auth/modify-access", finalValues)
      .then((response) => {
        if (response.data === "Changes Success") {
          // dispatch(fetchRoleAccess(location?.state?.id));
          toast.success(`Roles Changed Successfully`, {
            position: "top-right",
          });
          setUpdate(false);
          roleView();
        }
      })
      .catch((res) => {
        toast.error(`Role Changes Failed`, {
          position: "top-right",
        });
        setUpdate(false);
      });
  };

  const handleChange = (e, names) => {
    const { name, checked } = e.target;
    // console.log(names);
    if (name === names) {
      let allCheckList = users.find((el) => el.groupName === names);
      const finalObjects = {
        groupName: allCheckList.groupName,
        groupId: allCheckList.groupId,
        access: allCheckList.access?.map((el) => {
          return {
            ...el,
            isChecked: checked,
          };
        }),
      };
      seCall(!call);
      setUsers([...users, finalObjects]);
    } else {
      // all done from down \>
      let singelCheckbox = users.find((el) => el.groupName === names);

      const finalObjects = {
        groupName: singelCheckbox.groupName,
        groupId: singelCheckbox.groupId,
        access: singelCheckbox.access?.map((el) => {
          return el.accessName === name ? { ...el, isChecked: checked } : el;
        }),
      };

      seCall(!call);
      // );
      setUsers([...users, finalObjects]);
    }
  };

  const checkallfun = () => {
    let newArray = [];
    let uniqueObject = {};
    for (let i in users) {
      const objTitle = users[i]["groupName"];
      uniqueObject[objTitle] = users[i];
    }
    for (let i in uniqueObject) {
      newArray.push(uniqueObject[i]);
    }

    setUsers(newArray);
  };

  useEffect(() => {
    if (call === true) {
      checkallfun();
    } else if (call === false) {
      checkallfun();
    }
  }, [call]);
  const filteredUsers = users.filter((u) =>
    u.groupName.toLowerCase().includes(searchTerm.toLowerCase())
  );
  // console.log("filteredUsers", filteredUsers);

  return (
    <>
      <Card className="">
        <div className="d-flex justify-content-between align-items-center mb-2">
          {/* Left side (title + toggle + search) */}
          <div className="d-flex align-items-center gap-3">
            <h5 className="mb-0">ROLE ACCESS : {location?.state?.name}</h5>

            <div className="d-flex align-items-center gap-2">
              <span>Expand menu :</span>
              <Tooltip
                placement="rightBottom"
                title={expandAll ? "Collapse All" : "Expand All"}
              >
                <Switch
                  size="small"
                  checked={expandAll}
                  onChange={(checked) => toggleAllDropdowns(checked)}
                />
              </Tooltip>
            </div>

            <Input
              style={{
                width: 220,
                borderRadius: "50px",
                padding: "4px 15px",
              }}
              placeholder="Search roles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Right side (Go Back button) */}
          <Button onClick={roleView}>Go Back</Button>
        </div>

        {accessIsLoading ? (
          <div>
            <Skeleton
              count={15}
              style={{ height: "3rem" }}
              baseColor="#f7f7f7"
              highlightColor="#D4D4D8"
              width="100%"
            />
          </div>
        ) : (
          <>
            <Row className="ml-4">
              {filteredUsers?.map((eli, index) => (
                <div key={index}>
                  <Col className="form-check d-flex mt-3">
                    <input
                      type="checkbox"
                      className="form-check-input "
                      name={eli.groupName}
                      id="circle"
                      style={{ marginTop: "6px" }}
                      checked={
                        !eli.access.some((user) => user?.isChecked !== true)
                      }
                      onChange={(e) => handleChange(e, eli.groupName)}
                    />
                    <h5 className="form-check-label ms-2">{eli.groupName}</h5>
                    <span
                      className=""
                      onClick={() => {
                        toggleOpen(eli.groupName);
                      }}
                      key={index}
                    >
                      {isOpen[eli.groupName] ? (
                        <Tooltip placement="top" title="Shrink">
                          <MdArrowDropDown
                            style={{
                              fontSize: "1.4rem",
                              cursor: "pointer",
                            }}
                          />
                        </Tooltip>
                      ) : (
                        <Tooltip placement="top" title="Expand">
                          <MdArrowDropUp
                            style={{
                              fontSize: "1.4rem",
                              cursor: "pointer",
                            }}
                          />
                        </Tooltip>
                      )}
                    </span>
                  </Col>

                  <Row lg={3} className=" ml-5" key={index}>
                    {isOpen[eli.groupName] && (
                      <>
                        {" "}
                        {eli.access?.map((item, index) => (
                          <Col
                            key={index}
                            className="d-flex align-items-center"
                          >
                            <input
                              type="checkbox"
                              className="form-check-input"
                              id="circle"
                              name={item.accessName}
                              checked={item?.isChecked || false}
                              onChange={(e) => handleChange(e, eli.groupName)}
                            />
                            <span
                              className="form-check-label ms-2"
                              style={{ fontSize: "16.33px" }}
                            >
                              {item.accessName}
                            </span>
                          </Col>
                        ))}
                      </>
                    )}
                  </Row>
                </div>
              ))}
            </Row>
          </>
        )}
      </Card>
      <div className="d-flex justify-content-end my-3">
        <Button onClick={changeAccess}>
          {update ? "Updating..." : "Update Roles"}
        </Button>
      </div>
    </>
  );
};

export default Role;
