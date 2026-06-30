import React from 'react'
import { useState } from 'react'

import Header from '../../components/Header/Header';
import Exploremenu from '../../components/Exploremenu/Exploremenu';
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay';
import Appdownload from '../../components/Appdownload/Appdownload';


 function Home({search, category, setCategory}) {

    console.log("Home component rendered");

  
  return (

    <div id='home'>
      <Header />
      <Exploremenu category={category} setCategory={setCategory} />
      <FoodDisplay category= {category} search={search} />
      <Appdownload />
     </div> 
 

  );
}



export default Home;
