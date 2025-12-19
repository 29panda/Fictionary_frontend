{/*import React, { useEffect, useState } from "react";
import "./Login.css";
import endpoints from "../../utils/APIendpoints";
import { useNavigate } from "react-router-dom";
import bg from "/assets/bg.jpg";
import {useUserContext} from "../context/UserContext";
import { useGoogleLogin } from "@react-oauth/google";
import "../../index.css"
/*export const handleGoogleLogin = () => {
  const form = document.createElement("form");
  form.method = "POST";
  form.action = endpoints.GOOGLE_LOGIN;
  document.body.appendChild(form);
  form.submit();
};

  const Login = () => {
  const navigate = useNavigate();
  const context = useUserContext();
  const [message, setMessage] = useState();
  /*const handleGoogleLogin = useGoogleLogin({
    flow: "implicit",
    scope: "openid email profile",
    onSuccess: (tokenResponse) => {
      setMessage("Fetching your information from Google...");
      fetch(
        "https://www.googleapis.com/oauth2/v3/userinfo?id_token=" +
          tokenResponse.id_token
      )
        .then((res) => res.json())
        .then((res) => {
          setMessage("Signing you in...")
          fetch(endpoints.SOCIAL_LOGIN_TOKEN, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              access_token: tokenResponse.access_token,
              ...res
            }),
          })
            .then((res) => res.json())
            .then((res) => {
              setMessage("Logged in succesfully. Redirecting...");
              context.login(res.token);
              navigate("/play");
            })
            .catch((err) => console.error(err));
        });
    },
    onFailure: (error) => {
      console.log(error)
    }
  });
  const handleGoogleLogin = useGoogleLogin({
  flow: "implicit",
  scope: "openid email profile",

  onSuccess: (tokenResponse) => {
    console.log("Google response:", tokenResponse);

    fetch(endpoints.SOCIAL_LOGIN_TOKEN, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id_token: tokenResponse.id_token,
      }),
    })
      .then((res) => {
        console.log("Backend status:", res.status);
        return res.json();
      })
      .then((data) => {
        console.log("Backend response:", data);

        if (data.token) {
          context.login(data.token);
          navigate("/play");
        }
      })
      .catch((err) => console.error(err));
  },

  onError: (err) => console.error(err),
});


  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("redirected") === "true") {
      setMessage("Please log in to continue");
    }
  }, []);

  return (
    <div
          className="bg-dark-blue h-screen flex flex-col relative"
          style={{
            backgroundImage: `url(${bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
           
    <div className="login-container">
      <div className="login-box">
        <h1 className="mb-2">Login</h1>
        <div className="login-message font-pixel text-5xl">{message}</div>
        <button className="login-btn" onClick={handleGoogleLogin}>
          Click to login
        </button>
      </div>
    </div>
    </div>
  );
};

export default Login;*/}

import React, { useEffect, useState } from "react";
import "./Login.css";
import endpoints from "../../utils/APIendpoints";
import { useNavigate } from "react-router-dom";
import bg from "/assets/bg.jpg";
import { useUserContext } from "../context/UserContext";
import { useGoogleLogin } from "@react-oauth/google";

//console.log("CTX LOGIN:", useUserContext());

const Login = () => {
  const navigate = useNavigate();
  const { login } = useUserContext();
  const [message, setMessage] = useState("");

  const handleGoogleLogin = useGoogleLogin({
    flow: "implicit",
    scope: "openid email profile",

    onSuccess: async (tokenResponse) => {
      console.log("Google response:", tokenResponse);

      try {
        // ✅ Fetch user info from Google using access_token
        const googleUserRes = await fetch(
          `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${tokenResponse.access_token}`
        );
        const googleUser = await googleUserRes.json();
        console.log("Google user info:", googleUser);

        // Send Google user info to backend
        const res = await fetch(endpoints.SOCIAL_LOGIN_TOKEN, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: googleUser.email,
            name: googleUser.name,
            picture: googleUser.picture,
          }),
        });

        // Check if response is JSON
        const text = await res.text();
        let data;
        try {
          data = JSON.parse(text);
        } catch {
          throw new Error(text || "Backend did not return JSON");
        }

        console.log("Backend response:", data.token);

         if (data.token) {
        login(data.token, {
        username: googleUser.name,
        email: googleUser.email,
        picture: googleUser.picture,
        points: 0,
        current_round: 1,
        asteroid: 0,
        planet_boost: 0,
        cosmic_reveal: 0,
        dimensional_echo: 0,
      });

          setMessage("Logged in successfully. Redirecting...");
          navigate("/play");
        } else {
          setMessage("Login failed. Invalid backend response.");
        }

/*
        if (data.token && data.user) {
          login(data.token, {
            username: data.user.username,
            points: data.user.points,
            current_round: data.user.current_round,
            asteroid: data.user.asteroid,
            planet_boost: data.user.planet_boost,
            cosmic_reveal: data.user.cosmic_reveal,
            dimensional_echo: data.user.dimensional_echo,
            picture: data.user.picture,
          });

          setMessage("Logged in successfully. Redirecting...");
          navigate("/play");
        } else {
          setMessage("Login failed. Invalid backend response.");
        
        }*/
      } catch (err) {
        console.error(err);
        setMessage(`Login failed: ${err.message}`);
      }
    },

    onError: (err) => {
      console.error(err);
      setMessage("Google login failed.");
    },
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("redirected") === "true") {
      setMessage("Please log in to continue");
    }
  }, []);

  return (
    <div
      className="bg-dark-blue h-screen flex flex-col relative"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="login-container">
        <div className="login-box">
          <h1 className="mb-2">Login</h1>
          <div className="login-message font-pixel text-5xl">{message}</div>
          <button className="login-btn" onClick={handleGoogleLogin}>
            Click to login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
