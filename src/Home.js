import girl from "./img/girl.jpg";
import { toggleShow } from "./unit";
import React,{ useState } from "react";
function Home() {
  const  [show,setShow] = useState(false);
  return (
    <>
    <div className="page">
      <h1>Home Page</h1>
      <p>Welcome to my React multi-page website</p>
    </div>
    {/* main part  */}
    <div className="main-part">
    {/* img ka part */}
    <div className="girl-img">  
      <img src={girl} alt="gilr" />
  
    </div>
{/* next part text ! */}
    <div>
      <button className="main-btn" onClick={() => setShow(toggleShow(show))}>
        click me!</button>
         {/* <h2>This is a my javascript first page ! with react code!</h2> */}
        {show && (

      <h2>This is a my javascript first page !</h2>

        )}
     </div>
</div>

    </>
  );
}

export default Home;
