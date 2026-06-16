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
import WhyBoom from "../src/sections/WhyBoomburger/WhyBoomburger";

function App() {
  return (
    <>
      <Navbar />

      <Hero />
      <Explosion />
      <IngredientLab />
      <Reassembly />
      <WhyBoom />
      <FlavorImpact />
      <Reviews />
      <FinalReveal />
      <CTA />
    </>
  );
}

export default App;
