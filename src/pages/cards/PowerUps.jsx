{/*import React, { useEffect, useState } from "react";
import {useUserContext} from "../context/UserContext"; 
import endpoints from "../../utils/APIendpoints";
import { useNavigate } from "react-router-dom";
import PowerUpsViews from "./PowerUpsView";
import "./PowerUpShopView.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import "./GamingToast.css";
const PowerUps = () => {
  const [cards, setCards] = useState([]); 
  const [isLoading, setIsLoading] = useState(true); 
  const [userCoins, setUserCoins] = useState(0);
  const [updateState, setUpdateState] = useState(false);

  const refreshUpdateState = () => {
    setUpdateState(!updateState);
  };

  const navigate = useNavigate();
  const context = useUserContext();
  
  const getCards = async () => {
    setIsLoading(true); 
    try {
      const response = await fetch(endpoints.CARDS, {
        headers: {
          Authorization: `Token ${context.token || localStorage.getItem("fictionary_token")}`,
        },
      });

      if (response.status === 401) {
        context.logout();
        navigate("/signin?redirected=true");
        return;
      }

      const data = await response.json();
      setCards(data.cards || []); 
    } catch (error) {
      console.error("Error fetching cards:", error);
    } finally {
      setIsLoading(false); 
    }
  };
  const showCardRedeemedAlert = (cardDescription) => {
    toast(`🕹️ Power-Up Used: ${cardDescription} ⚡`, {
      position: "top-center",
      autoClose: 3000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      icon: "🎮", 
      className: "gaming-toast", 
    });
  };
  
  const getUserCoins = async () => {
    try {
      const response = await fetch(endpoints.GET_USER_COINS, {
        headers: {
          Authorization: `Token ${context.token || localStorage.getItem("fictionary_token")}`,
        },
      });

      if (response.status === 401) {
        context.logout();
        navigate("/sign-in?redirected=true");
        return;
      }

      const data = await response.json();
      setUserCoins(data.coins || 0); 
    } catch (error) {
      console.error("Error fetching user coins:", error);
    }
  };

  useEffect(() => {
    getCards();
    getUserCoins();
  }, [context.token, updateState]);

  let cardItems;
  if (isLoading) {
   
    cardItems = (
      <div className="text-center text-gray-400 font-expo text-xl mt-8">
        Loading Power Cards...
      </div>
    );
  } else if (cards.length > 0) {
  
    cardItems = cards.map((card, index) => (
      <PowerUpsViews
       key={index} 
       card={card} 
       refreshUpdateState={refreshUpdateState}
       onCardRedeemed={showCardRedeemedAlert} 
       />
    ));
  } else {
    
    cardItems = (
      <div className="text-center text-gray-400 font-expo text-xl mt-8">
        You have no Power Cards right now. Check back later!
      </div>
    );
  }
 

  return (
    <>
    
    <div className="bg-gradient-to-b from-blue-950 via-purple-950 to-black min-h-screen flex flex-col items-center p-8 ">
      <h1 className="text-3xl font-arcade text-yellow-400 mb-4 font-expo text-neon-yellow">
        PowerUps Available
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-5xl cards items-center justify-center">
        {cardItems}
      </div>
    </div>
    <ToastContainer />
    </>
  );
};

export default PowerUps;*/}

import React from "react";
import {useUserContext} from "../context/UserContext"; 
import endpoints from "../../utils/APIendpoints";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./GamingToast.css";

const PowerUps = () => {
  const context = useUserContext();
  const { user, token, setUser } = context;

  const powerCards = [
    { name: "asteroid", description: "Add 10 points" },
    { name: "planet_boost", description: "Add 20 points" },
    { name: "cosmic_reveal", description: "Random hint" },
    { name: "dimensional_echo", description: "Country of origin" },
  ];

  const useCard = async (cardName) => {
    try {
      const response = await fetch(endpoints.USE_POWER_CARD, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token || localStorage.getItem("fictionary_token")}`,
        },
        body: JSON.stringify({ card: cardName }),
      });

      const data = await response.json();

      if (response.status === 200 && data.success) {
        // Update user state
        setUser({
          ...user,
          [cardName]: true,
          points: cardName === "asteroid" ? user.points + 10 :
                  cardName === "planet_boost" ? user.points + 20 :
                  user.points,
        });

        // Show toast
        let message = `🕹️ ${cardName.replace("_", " ")} used!`;
        if (data.hint) message += ` Hint: ${data.hint}`;
        if (data.country) message += ` Country: ${data.country}`;

        toast(message, {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          icon: "🎮",
          className: "gaming-toast",
        });
      } else {
        toast(data.message || "Failed to use power card", {
          position: "top-center",
          autoClose: 3000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          icon: "⚠️",
          className: "gaming-toast",
        });
      }
    } catch (error) {
      console.error("Error using power card:", error);
      toast("Error using power card", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        icon: "⚠️",
        className: "gaming-toast",
      });
    }
  };

  return (
    <div className="bg-gradient-to-b from-blue-950 via-purple-950 to-black min-h-screen flex flex-col items-center p-8">
      <h1 className="text-3xl font-arcade text-yellow-400 mb-4 font-expo text-neon-yellow">
        PowerUps Available
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-5xl items-center justify-center">
        {powerCards.map((card) => (
          <button
            key={card.name}
            disabled={user[card.name]}
            onClick={() => useCard(card.name)}
            className={`p-4 rounded-lg font-bold text-white text-lg ${
              user[card.name] ? "bg-gray-500 cursor-not-allowed" : "bg-blue-700 hover:bg-blue-500"
            }`}
          >
            {card.name.replace("_", " ").toUpperCase()} <br />
            <span className="text-sm font-normal">{card.description}</span>
          </button>
        ))}
      </div>
      <ToastContainer />
    </div>
  );
};

export default PowerUps;

