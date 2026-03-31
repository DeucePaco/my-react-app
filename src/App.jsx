import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Body from "./Body";
import fooeter from "./sauve/fooeter";
import Button from "./sauve/Button";
import Card from "./sauve/Card";
import Greating from "./sauve/Greating";
import Students from "./sauve/students";
import Conditions from "./sauve/Conditions";
import Ternary from "./sauve/Ternary";
import Logical from "./sauve/Logical";
import Dashboard from "./sauve/Dashboard";
import Fruits from "./fichier/Fruits";
import Users from "./fichier/Users";
import Alert from "./Alert";
import InputForm from "./fichier/InputForm";
import Forms from "./fichier/Forms";
import Formulaire from "./fichier/Formulaire";
import ColorPicker from "./fichier/ColorPicker";
import UpdateObject from "./UpdateObject";
import UpdateArray from "./UpdateArray";
import ArrayObject from "./ArrayObject";
import ToDoList from "./ToDoList";
import MyComponent from "./MyComponent";
import DigitalClock from "./DigitalClock";
import ComposantA from "./fichier/CompoosantA";
import ComposantB from "./fichier/CompoosantB";
import ComposantC from "./fichier/CompoosantC";
import ComposantD from "./fichier/CompoosantD";
import UseRefComponent from "./UseRefComponent";

/* Portail Étudiants 
import Xeader from "./Mini/Xeader";
import Dashboards from "./Mini/Dashboards";
import Studentlist from "./Mini/StudentsList";
import FruitsList from "./Mini/FruitsList";
import Fouter from "./Mini/Fouter";
import StudentCard from "./Mini/StudentCard";
*/


function App() {

  return (
    <>
      <ComposantA />
    <br />
    <UseRefComponent />
      

    
     {/* 
     <DigitalClock/>
     
     <MyComponent/>
     <Formulaire />
    <InputForm />

    <ColorPicker />
      <Alert/>

    <Forms />

       <ToDoList/>

      <ArrayObject/>

      <UpdateArray/>
      <br />
      <UpdateObject/>
      
      <Footer />*/}
    </>
  );
}

export default App;

/*
    <>
      <Header />
      <Body />
      <Students name="John" age={20} major="Computer Science" graduated={false} />
      <Students name="Yves" />
      <Students />
      <Conditions /*isLoggedIn={true}  />
      <Greating />
      <Card />
      <Footer />
      <fooeter />
      <Button />
      <Ternary />
      <Logical />
      <Dashboard isLoggedIn={false} />
      <Fruits />
      <Users />



      <Xeader />
      <Dashboards/>
      <Studentlist />
      <StudentCard name="Yves" />
      <FruitsList />
      <Fouter />
    </>
    */