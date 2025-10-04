import { useParams } from "react-router-dom";
 
const Details= () => {
 
    const params = useParams();
 
    return (<>
        <h1>Details of user {params.id}</h1>
 
    </>);
}
 
export default Details;