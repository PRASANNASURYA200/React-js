import { StrictMode } from "react";
// import Student from "./Student";

// function App() {
//     return (
//         <>
//         <StrictMode>
//             <Student name="Prasanna" />
//             <Student name="Lakshmi" />
//             <Student name="Surya" />
//         </StrictMode>
//         </>
//     );
// }

// export default App;


// passing multiple props
import Student from "./student";

function App() {
    return (
        <>
            <Student name="Prasanna" age={22} city="Hyderabad" />
            <Student name="Shivani" age={23} city="Vijayawada" />
        </>
    );
}

export default App;