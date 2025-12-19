{/*import React, { useEffect, useState } from "react";
import "./PowerUpsView.css";
import {useUserContext} from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import ENDPOINTS from "../../utils/APIendpoints";
import powercard from "/assets/powercard.jpg";
import AsteroidCard from "/assets/AsteroidCard.png";
import CosmicRevealCard from "/assets/CosmicRevealCard.png";
import planetBoostCard from "/assets/planetBoostCard.png";
import DimEchoCard from "/assets/DimEchoCard.png";

const PowerUpsViews = ({ card, refreshUpdateState, onCardRedeemed }) => {
  const [isClicked, setIsClicked] = useState(false);
  const [available, setAvailable] = useState(false);

  const navigate = useNavigate();
  const context = useUserContext();

  const checkAval = () => {
    setAvailable(card.aval_cards[card.index] === "1");
    console.log("CheckAval");
  };

  const handleClick = () => {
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
      .then(() => {
        console.log("Button clicked");
        console.log(card.coins);
        refreshUpdateState(); 
        if (onCardRedeemed) {
          onCardRedeemed(card.desc);
        }
      });

    setIsClicked(!isClicked);
  };

  useEffect(() => {
    checkAval();
  }, [card, isClicked]);

  if (!available) return null;

  return (
    <div
      className={`p-6 max-w-sm rounded-lg shadow-lg text-white relative ${
        available ? "hover:shadow-green" : "hover:shadow-red"
      }`}
      onClick={handleClick}
      style={{
        backgroundImage: `url(${AsteroidCard})`,
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        height: "350px",
      }}
    >
      <div className="absolute inset-0 rounded-lg pointer-events-none">
        <div className="relative z-10 text-xl font-arcade uppercase mb-4 flex-auto mt-12 text-center">
          {card.text}
        </div>
        <div className="relative z-10 text-sm mb-2 ml-5 mr-5 text-center">{card.desc}</div>
        <div className="relative z-10 text-lg font-bold text-center">Coins: {card.coins}</div>
      </div>
    </div>
  );
};

export default PowerUpsViews;

import React, { useState } from "react";
import "./PowerUpsView.css";
import {useUserContext} from "../context/UserContext";
import ENDPOINTS from "../../utils/APIendpoints";

import AsteroidCard from "/assets/AsteroidCard.png";
import CosmicRevealCard from "/assets/CosmicRevealCard.png";
import PlanetBoostCard from "/assets/planetBoostCard.png";
import DimEchoCard from "/assets/DimEchoCard.png";

/* =========================
   CARD IMAGE MAP
   ========================= *//*

const CARD_IMAGES = {
  asteroid: AsteroidCard,
  cosmic_reveal: CosmicRevealCard,
  planet_boost: PlanetBoostCard,
  dimensional_echo: DimEchoCard,
};

const PowerUpsView = ({ card, refreshUpdateState, onCardRedeemed }) => {
  const context = useUserContext();
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const res = await fetch(ENDPOINTS.USE_POWER_CARD, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${
            context.token || localStorage.getItem("fictionary_token")
          }`,
        },
        body: JSON.stringify({
          card: card.type, // asteroid / planet_boost / cosmic_reveal / dimensional_echo
        }),
      });

      const data = await res.json();

      if (data.success) {
        onCardRedeemed?.(card.desc);
        refreshUpdateState();
      }
    } catch (err) {
      console.error("Power card failed", err);
    } finally {
      setLoading(false);
    }
  };

  const cardImage = CARD_IMAGES[card.type] || AsteroidCard;
  const cardClass = `card-wrapper card-${card.type}`;

  return (
    <div className={cardClass} onClick={handleClick}>
      <img
        src={cardImage}
        alt={card.type}
        className="power-card-img"
        draggable={false}
      />

      <div className="card-content cards">
        <h3 className="card-title">{card.text}</h3>
        <p className="card-desc">{card.desc}</p>
      </div>
    </div>
  );
};

export default PowerUpsView;*/}

import React, { useState } from "react";
import "./PowerUpsView.css";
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

/*const PowerUpsView = ({ card, refreshUpdateState, onCardRedeemed }) => {
  const normalizedType = card.type?.toUpperCase()
  console.log("POWERUPS VIEW:", card.type, "=>", normalizedType);
  const context = useUserContext();
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (loading) return;
    setLoading(true);

    try {
      const res = await fetch(ENDPOINTS.USE_POWER_CARD, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${
            context.token || localStorage.getItem("fictionary_token")
          }`,
        },
        body: JSON.stringify({
          card: normalizedType, // MUST be ASTEROID / PLANET_BOOST / etc.
        }),
      });

      const data = await res.json();

      if (data.success) {
        onCardRedeemed?.(card.desc);
        refreshUpdateState();
      }
    } catch (err) {
      console.error("Power card failed", err);
    } finally {
      setLoading(false);
    }
  };
  //const normalizedType = card.type?.toUpperCase();
  const cardImage = CARD_IMAGES[normalizedType] || AsteroidCard;
  const cardClass = `card-wrapper card-${normalizedType?.toLowerCase()}`;


  return (
    <div className={cardClass} onClick={handleClick}>
      <img
        src={cardImage}
        alt={card.type}
        className="power-card-img"
        draggable={false}
      />

      <div className="card-content cards">
        <h3 className="card-title">{card.text}</h3>
        <p className="card-desc">{card.desc}</p>
      </div>
    </div>
  );
};

export default PowerUpsView;*/


const PowerUpShopView = () => {
  const { token } = useUserContext();
  const [cards, setCards] = useState([]);
  const [coins, setCoins] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return; // ⬅️ VERY IMPORTANT

    const fetchData = async () => {
      try {
        const cardsRes = await fetch(ENDPOINTS.cards, {
          headers: {
            Authorization: `Token ${token}`,
          },
        });

        if (!cardsRes.ok) {
          console.error("Cards fetch failed", cardsRes.status);
          return;
        }

        const cardsData = await cardsRes.json();
        setCards(cardsData);

        const coinsRes = await fetch(ENDPOINTS.getUserCoins, {
          headers: {
            Authorization: `Token ${token}`,
          },
        });

        if (coinsRes.ok) {
          const coinsData = await coinsRes.json();
          setCoins(coinsData.coins);
        }
      } catch (err) {
        console.error("PowerUp shop error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  if (loading) return null;

  return (
    <>
      <h1>Power-Up Shop</h1>
      <h2>Coins: {coins}</h2>

      {cards.length === 0 ? (
        <p>No Power-Ups Available</p>
      ) : (
        cards.map(card => (
          <div key={card.id}>{card.name}</div>
        ))
      )}
    </>
  );
};

export default PowerUpShopView;



