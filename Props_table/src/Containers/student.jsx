import { students } from "../Data/student";

const Student=()=>{
  return(
    <>
    <h1>This is Student Table</h1>
    <button>Add Student</button>
    <table border='1'>
      <thead >
        <tr>
         <th>S No.</th>
         <th>Name</th>
         <th>Age</th>
         <th>Gender</th>
         <th>Email</th>
         <th>Department</th>
         <th>Year</th>
         </tr>
      </thead>
      <tbody>
          {students.map((students,index)=>(
            <tr>
                <td>{index+1}</td>
                <td>{students.name}</td>
                <td>{students.age}</td>
                <td>{students.gender}</td>
                <td>{students.email}</td>
                <td>{students.department}</td>
                <td>{students.year}</td>
            </tr>
          ))}
      </tbody>
    </table>
    </>
  );
};
export default Student;