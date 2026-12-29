import { StrictMode } from 'react'
import Student from './Containers/student';
import Staff from './Containers/staff';
import Subjects from './Containers/subjects';

const  App=()=>{
  return(
  <div>
    <StrictMode>
      <Student />
      <Staff />
      <Subjects />
    </StrictMode>
  </div>
  );
};
export default App;
