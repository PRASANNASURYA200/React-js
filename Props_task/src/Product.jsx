const Product=(props)=>{
    // console.log(props);//{value:{id,name,}}
    
    return(
        <>
     <div>
         <h3>Id:{props.value.id}</h3>
         <h3>Names:{props.value.stu_name}</h3>
         <h3>Ages:{props.value.age}</h3>
         <h3>Gender:{props.value.gender}</h3>
         <h3>Email:{props.value.email}</h3>
         </div>
        </>
    )
}
export default Product;