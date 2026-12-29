import { subjects } from "../Data/subject";

const Subjects=()=>{
  return(
    <>
    <h1>This is Subjects Table</h1>
    <button>Add Subjects</button>
        <table border='1'>
          <thead >
            <tr>
             <th>S No.</th>
             <th>Subject_Name</th>
             <th>Subjecct_code</th>
             <th>Department</th>
             <th>Credits</th>
             <th>Semester</th>
             </tr>
          </thead>
          <tbody>
              {subjects.map((subjects,index)=>(
                <tr>
                    <td>{index+1}</td>
                    <td>{subjects.subject_name}</td>
                    <td>{subjects.subject_code}</td>
                    <td>{subjects.department}</td>
                    <td>{subjects.credits}</td>
                    <td>{subjects.semester}</td>
                </tr>
              ))}
          </tbody>
        </table>
    </>
  );
};
export default Subjects;