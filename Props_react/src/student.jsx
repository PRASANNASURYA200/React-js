// function Student(props) {
//     return (
//         <h1>Hello {props.name}</h1>
//     );
// }

// export default Student;




function Student({ name, age, city }) {
    return (
        <>
            <h2>Name: {name}</h2>
            <h3>Age: {age}</h3>
            <h3>City: {city}</h3>
            <hr />
        </>
    );
}

export default Student;