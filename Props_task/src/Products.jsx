import { data } from "./data";

const Product=()=>{
    return(
        <>
        <div>
        {
            data.map((value)=>(
                <>
                <Product value={value} />
                </>
            ))}
        </div>
        </>
    );
};
export default Product;