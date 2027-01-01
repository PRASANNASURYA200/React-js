import {students} from "../Data/student";
import Button from "../Util/button";
import Searchbar from "../Util/searchbar";
import Table from "../Util/table";

const Student=()=>{
  const columns=Object.keys(students[0]);  
  const value="student";
  return(
    <>
    <h1>This is Student Table</h1>
    <Button value="Student" />
    <Searchbar value={value} />
    <Table cols={columns} data={students}/>
    </>
  );
};
export default Student;