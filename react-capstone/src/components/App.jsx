
import { useState } from 'react';
import ProductList from './ProductList';
import './App.css';
import AboutUs from './AboutUs';

function App() {
  
  const [showProductList, setShowProductList] = useState(false); {/*State is responsible for hiding/showing components */}

  const handleGetStartedClick = () => { 
    setShowProductList(true);
  };

  const handleHomeClick = () => { //Handled on ProductList
    setShowProductList(false); //
  };

  return (
    <div className="app-container">

      {/*Contains on-load Informational screen*/}
      <div className={`landing-page ${showProductList ? 'fade-out' : ''}`}> {/*If showProductList is true, entire div fades out*/}
        <div className="background-image"></div>
        <div className="content">
         <div className="landing_content">
         <h1>Welcome To Paradise Nursery</h1>
          <div className="divider"></div>
          <p>Where Green Meets Serenity</p>
         
          <button className="get-started-button" onClick={handleGetStartedClick}>
            Get Started
          </button>
         </div>
          <div className="aboutus_container">
          <AboutUs/> {/*Contents of AboutUs.jsx */}
          </div>
          </div>
      </div>
      {/* */}

      {/*Contains grid of produts and a conditional shopping cart display */}
      <div className={`product-list-container ${showProductList ? 'visible' : ''}`}>  {/*if showProductList(true), displays */}
        <ProductList onHomeClick={handleHomeClick}/> {/*handleHomeClick function is passed to ProductList.jsx */}
      </div>
    </div>
  );
}

export default App;



