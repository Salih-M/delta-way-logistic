import { Routes, Route } from "react-router-dom";

// Layout
import MainLayout from "./layouts/MainLayout";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import SeaFreight from "./pages/SeaFreight";
import RoadFreight from "./pages/RoadFreight";
import AirFreight from "./pages/AirFreight";
import GlobalNetwork from "./pages/GlobalNetwork";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />

        <Route path="about" element={<About />} />

        <Route path="services" element={<Services />} />

        <Route path="services/sea-freight" element={<SeaFreight />} />

        <Route path="services/road-freight" element={<RoadFreight />} />

        <Route path="services/air-freight" element={<AirFreight />} />

        <Route path="network" element={<GlobalNetwork />} />

        <Route path="contact" element={<Contact />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
