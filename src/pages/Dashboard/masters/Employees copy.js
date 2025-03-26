import React, { useContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchchangeEmployeeRole,
  fetchGetEmployee,
  fetchGetEmployeeRole,
} from '../../../redux/getEmployeeSlice/getEmployeeSlice';
import { Context } from '../../../components/common/AppCentralisedDataStore';
import { Table, Form, Button, Modal } from 'react-bootstrap';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import AddEmployees from './AddEmployess';

const Employees = () => {
  const dispatch = useDispatch();
  const { getEmployee, getEmployeeRole, isLoadingGetEmployee } = useSelector(
    (state) => state.getEmployeeSlices
  );
  const { inputFields } = useContext(Context);

  // const [roles, setRoles] = useState(() => {
  //   const savedRoles = localStorage.getItem('employeeRoles');
  //   return savedRoles ? JSON.parse(savedRoles) : {};
  // });
  // "Id": 1,"EmployeeName":"abcd","RoleId": 1,"clinicId" : 66

  const [roles, setRoles] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [newEmpName, setNewEmpName] = useState('');
  const [newEmpRole, setnewEmpRole] = useState('');

  useEffect(() => {
    dispatch(fetchGetEmployee(inputFields));
    dispatch(fetchGetEmployeeRole());
  }, [inputFields, dispatch]);

  const handleRoleChange = (empId, newRoleId) => {
    const emp = getEmployee.find((e) => e.id === empId);
    if (emp) {
      const values = {
        Id: emp.id,
        EmployeeName: emp.providerName,
        RoleId: newRoleId,
        ClinicId: inputFields,
      };
      // console.log('values :>> ', values);
      dispatch(fetchchangeEmployeeRole(values))
        .unwrap()
        .then(() => {
          setRoles((prev) => ({
            ...prev,
            [empId]: newRoleId,
          }));
        })
        .catch((error) => {
          console.log(error);
        });
    }
    // const updatedRoles = {
    //   ...roles,
    //   [empId]: newRoleId,
    // };
    // setRoles(updatedRoles);
    // localStorage.setItem('employeeRoles', JSON.stringify(updatedRoles));
  };
  const handleAddEmployee = () => {
    if (newEmpName && newEmpRole) {
      const newEmployee = {
        EmployeeName: newEmpName,
        RoleId: newEmpRole,
        ClinicId: inputFields,
      };
      // dispatch(fetchchangeEmployeeRole(newEmployee))
      //   .unwrap()
      //   .then(() => {
      //     setNewEmpName('');
      //     setnewEmpRole('');
      //     setShowModal(false);
      //   })
      //   .catch((error) => {
      //     console.error(error);
      //   });
    }
  };

  if (isLoadingGetEmployee) {
    return (
      <div className='employee-container'>
        <Skeleton
          count={7}
          height='2rem'
          baseColor='#f7f7f7'
          highlightColor='#D4D4D8'
          style={{ marginBottom: '10px' }}
        />
      </div>
    );
  }

  return (
    <div className='employee-container '>
      <Button className='mb-3' onClick={() => setShowModal(true)}>
        Add Employee
      </Button>
      <AddEmployees
        showModal={showModal}
        setShowModal={setShowModal}
        getEmployeeRole={getEmployeeRole}
      />
      {/* <Modal
        show={showModal}
        className=''
        centered
        aria-labelledby='contained-modal-title-vcenter'
        onHide={() => setShowModal(false)}
      >
        <Modal.Header closeButton>
          <Modal.Title>Add new employee</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group controlId='employeeName'>
              <Form.Label>Add New Employee:</Form.Label>
              <Form.Control
                type='text'
                placeholder='Enter employee name'
                value={newEmpName}
                onChange={(e) => setNewEmpName(e.target.value)}
              ></Form.Control>
            </Form.Group>
            <Form.Group controlId='employeeRole'>
              <Form.Label>Role:</Form.Label>
              <Form.Select
                value={newEmpRole}
                onChange={(e) => setnewEmpRole(e.target.value)}
              >
                <option>Select a role</option>
                {getEmployeeRole?.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.role}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant='secondary' onClick={() => setShowModal(false)}>
            Close
          </Button>
          <Button variant='primary' onClick={handleAddEmployee}>
            Submit
          </Button>
        </Modal.Footer>
      </Modal> */}
      <Table className='table-striped fixed-to '>
        <thead>
          <tr>
            <th>Provider Name</th>
            <th> Provider Role</th>
          </tr>
        </thead>
        <tbody>
          {getEmployee?.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.providerName}</td>
              <td>
                <Form.Select
                  value={roles[emp.id] || emp.roleId}
                  onChange={(e) => handleRoleChange(emp.id, e.target.value)}
                  className='custom-select'
                  style={{ width: '230px', backgroundColor: '#fff' }}
                >
                  {getEmployeeRole?.map((role) => (
                    <option key={role.id} value={role.id}>
                      {role.role}
                    </option>
                  ))}
                </Form.Select>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default Employees;
