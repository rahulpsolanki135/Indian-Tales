import { Navigation } from '../components/layout';
import { Footer } from '../components/layout';
import './Map.css';

const Map = () => {
  return (
    <div className="mapContainer flex">
      <Navigation />
      
      <div className="mapHeaderSection">
        <h2 className="textCenter">
          🗺️ Discover India's Heritage Treasures
        </h2>
        <h4 className="textCenter">
          Explore the top ten magnificent historical sites across India. Each marker tells a story of our rich cultural heritage and architectural brilliance. Click on any location to uncover its secrets and marvel at India's incredible diversity!
        </h4>
      </div>

      <div className="mapWrapper">
        <div className="mapDecorationTop">
          <div className="decorativeIcon">🏛️</div>
          <div className="decorativeIcon">🕌</div>
          <div className="decorativeIcon">⛩️</div>
        </div>
        
        <iframe
          src="https://www.google.com/maps/d/embed?mid=1qljNjqtJ0nkzEDCaESC6M_kkVhmU7vs&ehbc=2E312F"
          width="65%"
          height="500"
          style={{ border: '0', alignSelf: 'center' }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          title="Heritage Sites of India Interactive Map"
        ></iframe>
        
        <div className="mapDecorationBottom">
          <div className="mapTip">
            💡 <span>Pro tip: Use full-screen mode for the best exploration experience!</span>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Map;
