import { Route, Routes} from "react-router-dom"
import AddData from "../pages/AddData";
import Form from "../pages/Form";
import FormData from "../pages/FormData";

const Routing = () => {
  return (
    <>
    <Routes>
        <Route path="" element={<AddData/>}/>
        <Route path="/form" element={<Form/>}/>
         <Route path="/form-data" element={<FormData/>}/>
    </Routes>
    </>
  )
}

export default Routing