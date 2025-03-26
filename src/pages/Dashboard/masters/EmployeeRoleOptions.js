import React, { useContext, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { fetchchangeEmployeeRole } from '../../../redux/getEmployeeSlice/getEmployeeSlice';
import { Context } from '../../../components/common/AppCentralisedDataStore';

const EmployeeRoleOptions = (props) => {
  const dispatch = useDispatch();
  const [selectedRole, setSelectedRole] = useState(props.value);
  const { inputFields } = useContext(Context);
  //   useEffect(() => {
  //     setSelectedRole(props.value);
  //   }, [props.value]);
  // console.log('inputFields :>> ', inputFields);
  const handleChange = (event) => {
    const newRoleId = event.target.value;
    setSelectedRole(newRoleId);
    props.stopEditing(newRoleId);
    const empId = props.data.id;
    const values = {
      Id: empId,
      EmployeeName: props.data.providerName,
      RoleId: newRoleId,
      ClinicId: props.context.inputFields,
    };

    dispatch(fetchchangeEmployeeRole(values))
      .unwrap()
      .then(() => {
        console.log('Role updated successfully');
      })
      .catch((error) => {
        console.error('Error updating role:', error);
      });
  };
  // console.log('Role options:', props.roleOptions);
  // console.log('props :>> ', props);

  return (
    <select value={selectedRole} onChange={handleChange}>
      <option value='' disabled>
        Select a role
      </option>
      {props.roleOptions && props.roleOptions.length > 0 ? (
        props.roleOptions?.map((role) => (
          <option key={role.id} value={role.id}>
            {role.role}
          </option>
        ))
      ) : (
        <option value='' disabled>
          No roles available
        </option>
      )}
    </select>
  );
};

export default EmployeeRoleOptions;
