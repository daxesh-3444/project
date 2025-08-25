import Navbar from "./components/Navbar";
import SplitSection from "./components/SplitSection";
import Design from "./components/Design";
import Boost from "./components/Boost";
import DocumentationSection from "./components/DocumentationSection";
import TestimonialSection from "./components/TestimonialSection";
import Logo from "./components/Logo";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";
import FilteredProductList from "./components/FilteredProductList";
import InputSection from "./components/InputSection";

function App() {
  return (
    <>
      <Navbar />
      <SplitSection/>
      <Design/>
      <Boost/>
      <DocumentationSection/>
      <TestimonialSection/>
      <Logo/>
      <Pricing/>
      <Footer/> 
      {/* <FilteredProductList /> */}

    </>
  );
}
export default App;
