{/*import React, { useEffect, useState } from "react";
import "./PowerUpShopView.css";
import {useUserContext} from "../context/UserContext"; 
import { useNavigate } from "react-router-dom";
import ENDPOINTS from "../../utils/APIendpoints";
import powercard from "/assets/powercard.jpg";
import AsteroidCard from "/assets/AsteroidCard.png";
import CosmicRevealCard from "/assets/CosmicRevealCard.png";
import planetBoostCard from "/assets/planetBoostCard.png";
import DimEchoCard from "/assets/DimEchoCard.png";

const PowerUpShopView = ({ card, refreshUpdateState }) => {
  const [isClicked, setIsClicked] = useState(false);
  const [available, setAvailable] = useState(false);

  const navigate = useNavigate();
  const context = useUserContext();

  const checkAval = () => {
    setAvailable(card.aval_cards[card.index] === '1');
    console.log('CheckAval')
  };


  const handleAvalText = () => {
    return !available ? (
      <></>
    ) : <> </>;
  };
 
  const handleClick = () => {
    // if (!available) {
    //   console.log("asdf");
    //   return; 
    // }

    fetch(ENDPOINTS.CHANGE_CARD_STATUS, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${
          context.token || localStorage.getItem("fictionary_token")
        }`,
      },
      body: JSON.stringify({ index: card.index, coins: card.coins }),
    })
      .then((res) => res.json())
      .then((res) => {
        console.log("button clicked");
        console.log(card.coins);
        refreshUpdateState();
      });

    setIsClicked(!isClicked);
  };

  useEffect(checkAval, [card, isClicked]);

  if(!available){return (
  <div
    className="card-wrapper"
    onClick={handleClick}
  >
    {/* CARD IMAGE */}{/*
    <img
      src={AsteroidCard}
      alt="Asteroid Card"
      className="asteroid-card-img"
    />

    {/* CARD TEXT */}{/*
    <div className="card-content cards">
      <h3 className="card-title">{card.text}</h3>
      <p className="card-desc">{card.desc}</p>
      <div className="card-coins">Coins: {card.coins}</div>
    
    );} else {
    return (
      <></>
    )
  }
};

export default PowerUpShopView;
<div
      className={`p-6 max-w-sm rounded-lg shadow-lg text-white relative cards`}
      onClick={handleClick}
      style={{
        backgroundImage: `url(${AsteroidCard})`,
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        height: "370px",
      }}
    >
      <div className="absolute inset-0 rounded-lg pointer-events-none">
        <div className="relative z-10 text-xl font-arcade uppercase mb-4 text-center mt-12">
          {card.text}
        </div>
        <div className="relative z-10 text-md mb-2 text-center ml-7 mr-7">
          {card.desc}
        </div>
        <div className="relative z-10 text-lg font-bold text-center">
          Coins: {card.coins}
        </div>
        {handleAvalText()}
      </div>
    </div>
    </div>
*/}


import React, { useEffect, useState } from "react";
import "./PowerUpShopView.css";
import {useUserContext} from "../context/UserContext";
import ENDPOINTS from "../../utils/APIendpoints";

import AsteroidCard from "/assets/AsteroidCard.png";
import CosmicRevealCard from "/assets/CosmicRevealCard.png";
import planetBoostCard from "/assets/planetBoostCard.png";
import DimEchoCard from "/assets/DimEchoCard.png";

/* =========================
   CARD IMAGE MAP
   ========================= */
const CARD_IMAGES = {
  ASTEROID: AsteroidCard,
  COSMIC_REVEAL: CosmicRevealCard,
  PLANET_BOOST: planetBoostCard,
  DIMENSIONAL_ECHO: DimEchoCard,
};

const PowerUpShopView = ({ card, refreshUpdateState }) => {
  const normalizedType = card.type?.toUpperCase();
  console.log("SHOP VIEW:", card.type, "=>", normalizedType);

  const [isUsed, setIsUsed] = useState(false);
  
const context = useUserContext();
  /* =========================
     CHECK AVAILABILITY
     ========================= */
  /*useEffect(() => {
  if (!card?.aval_cards || card.index === undefined) {
    setIsUsed(false);
    return;
  }
  setIsUsed(card.aval_cards[card.index] === "1");
}, [card]);*/


  /* =========================
     CLICK HANDLER
     ========================= */
  const handleClick = () => {
    if (isUsed) return;

    fetch(ENDPOINTS.CHANGE_CARD_STATUS, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${
          context.token || localStorage.getItem("fictionary_token")
        }`,
      },
      body: JSON.stringify({
        index: card.index,
        coins: card.coins,
      }),
    })
      .then((res) => res.json())
      .then(() => {
        refreshUpdateState();
      });
  };

  /* =========================
     HIDE USED CARDS
     ========================= */
  if (isUsed) return null;
 // const normalizedType = card.type?.toUpperCase();
  const cardImage = CARD_IMAGES[normalizedType] || AsteroidCard;
  const cardClass = `card-wrapper card-${normalizedType?.toLowerCase()}`;

  return (
    <div className={cardClass} onClick={handleClick}>
      {/* CARD IMAGE */}
      <img
        src={cardImage}
        alt={normalizedType}
        className="power-card-img"
        draggable={false}
      />

      {/* CARD CONTENT */}
      <div className="card-content cards">
        <h3 className="card-title">{card.text}</h3>
        <p className="card-desc">{card.desc}</p>
        <div className="card-coins">Coins: {card.coins}</div>
      </div>
    </div>
  );
};

export default PowerUpShopView;

