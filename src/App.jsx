import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";

import CTA from "../src/sections/CTA/CTA";
import Explosion from "../src/sections/Explosion/Explosion";
import FinalReveal from "../src/sections/FinalReveal/FinalReveal";
import FlavorImpact from "../src/sections/FlavorImpact/FlavorImpact";
import IngredientLab from "../src/sections/IngredientLab/IngredientLab";
import Reassembly from "../src/sections/Reassembly/Reassembly";
import Reviews from "../src/sections/Reviews/Reviews";
import Xray from "../src/sections/Xray/Xray";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Navbar />

      <Hero />
      <Explosion />
      <IngredientLab />
      <Reassembly />
      <Xray />
      <FlavorImpact />
      <Reviews />
      <FinalReveal />
      <CTA />
    </>
  );
}

export default App;
