import { useState } from "react";
import "./CityCard.css";

interface CityCardProps {
  url: string;
  name: string;
  cityDes: string;
  cityTitle: string;
  cityUrl: string;
}

const CityCard: React.FC<CityCardProps> = ({ url, name, cityDes, cityTitle, cityUrl }) => {
  const [isOpen, setIsopen] = useState(false);

  function open360() {
    setIsopen(true);
    document.body.style.overflow = 'hidden';
  }

  function close360() {
    setIsopen(false);
    document.body.style.overflow = 'unset';
  };

  return (
    <>
      <div className="cityCard" title="click to view 360deg" onClick={open360}>
        <img src={url} alt="city" />
        <div className="name">
          <span>{name}</span>
          <p>{cityDes}</p>
        </div>
      </div>
      {isOpen ? (
        <div className="container360">
          <iframe
            title={cityTitle}
            width="100%"
            height="100%"
            src={cityUrl}
            allowFullScreen
          ></iframe>
          <i
            onClick={close360}
            className="fa-solid fa-times"
            id="closeBtn"
          ></i>
        </div>
      ) : null}
    </>
  );
};

export default CityCard;
