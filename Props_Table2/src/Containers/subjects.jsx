import {subjects} from "../Data/subject";
import Button from "../Util/button";
import Searchbar from "../Util/searchbar";
import Table from "../Util/table";

  const Subjects=()=>{
  const columns=Object.keys(subjects[0]);
  const value="subjects"
  return(
    <>
    <h1>This is Subjects Table</h1>
    <Button value="Subjects" />
        <Searchbar value={value} />

       <Table cols={columns} data={subjects}/> 
    </>
  );
};
export default Subjects;