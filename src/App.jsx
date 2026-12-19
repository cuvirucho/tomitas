import { useLenis } from "./hooks/useLenis.js";
import { Nav } from "./components/Nav.jsx";
import { Hero } from "./components/Hero.jsx";
import { DishArt } from "./components/DishArt.jsx";
import { Ingredients } from "./components/Ingredients.jsx";
import { Story } from "./components/Story.jsx";
import { Creators } from "./components/Creators.jsx";
import { Gallery } from "./components/Gallery.jsx";
import { Closing } from "./components/Closing.jsx";
import { ProgressBar } from "./components/ui/ProgressBar.jsx";

export default function App() {
  useLenis();

  return (
    <div className="app">
      <a className="skip-link" href="#plato">Saltar al contenido</a>
      <ProgressBar />
      <Nav />
      <main>
        <Hero />
        <DishArt />
        <Ingredients />
        <Story />
        <Creators />
        <Gallery />
        <Closing />
      </main>
    </div>
  );
}
