// const Apps = () => {
//     const onSubmit=(event)=>{
//         event.preventDefault();
//         console.log(event);
//         alert(`Username:${(event.target["0"].value)}------Password:${event.target["1"].value}------`);
//         console.log(event.target["0"].value);
//         console.log(event.target["1"].value);

//     };
//   return (
//     <div>
//       <>
//       <form onSubmit={onSubmit}>
//         <input type="text"  placeholder="Enter name.."/>
//      <input type="password"  placeholder="Enter password.."/>
//       <button type="submit">Submit</button>
//       </form>
//       </>
//     </div>
//   )
// }

// export default Apps;


// mouse over
const Apps = () => {
    function onmouseover(){
        console.log("Moving.....");
        
    }
    function onmouseout(){
        console.log("Moving out");
        
    }
  return (
   <>
   <h1 onMouseOver={onmouseover} onMouseOut={onmouseout}>Mouse your mouse</h1>
   </>
  )
}

export default Apps
