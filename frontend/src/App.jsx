import MainRoutes from "./routes/MainRoutes"
import Navbar from "./components/Navbar";
import { useEffect } from "react";
import { asyncCurrentuser } from "./store/actions/userAction";
import { useDispatch } from "react-redux";
import { asyncLoadProducts } from "./store/actions/productAction";

const App = () => {

      const dispatch = useDispatch();

      useEffect(() => {
            dispatch(asyncLoadProducts());
            dispatch(asyncCurrentuser());
      }, []);

  return (
      <>
            <div className="font-[aeonik]">
                  <Navbar/>
                  <MainRoutes/>
            </div>
      </>
  )
}

export default App