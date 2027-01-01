import {staff} from "../Data/staff";
import Button from "../Util/button";
import Searchbar from "../Util/searchbar";
import Table from "../Util/table";

const Staff=()=>{
  const columns=Object.keys(staff[0]);
  const value="Student"
  
  return(
    <>
    <h1>This is Staff Table</h1>
    <Button value="Staff" />
    <Searchbar value={value} />
      <Table cols={columns} data={staff} /> 
    </>
  );
};
export default Staff;