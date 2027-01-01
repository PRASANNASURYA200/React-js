 const Table=(props)=>{
    console.log(props);
    
    return(<>
    <table border='1'>
        <thead>
            <tr>
                {props.cols.map((col)=>(
                        <>
 <th>{col[0].toUpperCase()+col.slice(1)}</th>
                        </>
                    ))}
            </tr>
        </thead>
        <tbody>
         {props.data.map((row)=>(
             <>
             <tr>
                {props.cols.map((col)=>(
                    <>
                    <td>{row[col]}</td>
                    </>
                ))}
             </tr>
             </>
         ))}
        </tbody>
    </table>
    </>
    );
};
export default Table;