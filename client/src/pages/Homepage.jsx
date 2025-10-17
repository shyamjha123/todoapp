import React from "react";
import Navbar from "../components/navbar/Navbar";
import Login from "../user/auth/Login";

const styles = {
   container:{
    display:"flex",
    flexDirection:"column"
   },

}
const Homepage = () => {
  return (
    <>
      <div style={styles.container}>
        <Login/>
      </div>
    </>
  );
};

export default Homepage;
