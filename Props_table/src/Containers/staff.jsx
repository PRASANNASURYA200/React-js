import { staff } from "../Data/staff";

const Staff=()=>{
  return(
    <>
    <h1>This is Staff Table</h1>
    <button>Add Staff</button>
        <table border='1'>
          <thead >
            <tr>
             <th>S No.</th>
             <th>Name</th>
             <th>Age</th>
             <th>Gender</th>
             <th>Email</th>
             <th>Department</th>
             <th>Designation</th>
             <th>salary</th>
             </tr>
          </thead>
          <tbody>
              {staff.map((staff,index)=>(
                <tr>
                    <td>{index+1}</td>
                    <td>{staff.name}</td>
                    <td>{staff.age}</td>
                    <td>{staff.gender}</td>
                    <td>{staff.email}</td>
                    <td>{staff.department}</td>
                    <td>{staff.designation}</td>
                    <td>{staff.salary}</td>
                </tr>
              ))}
          </tbody>
        </table>
    </>
  );
};
export default Staff;