import { useState } from "react";
import { useAioha, AiohaModal } from "@aioha/react-ui";
import { KeyTypes } from "@aioha/aioha";
import "@aioha/react-ui/dist/build.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const BASE_URL = import.meta.env.VITE_API_BASE_URL;


export const Login = () => {
  const [modalDisplayed, setModalDisplayed] = useState(false);
  const { user, logout } = useAioha();
  const navigate = useNavigate();
  const proof = new Date().toISOString();

  // Login to Distriator API
  const loginWithDistriator = async (username, pubkey, proof, challenge) => {
    try {
      const res = await axios.post(`${BASE_URL}/login`, {
        username,
        pubkey,
        proof,
        challenge,
      });

      const token = res.data.token;
      localStorage.setItem("accessToken", token);
      console.log("Distriator token saved:", token);

      return true;
    } catch (err) {
      console.error("Distriator login failed:", err.response?.data || err.message);
      return false;
    }
  };

  // Called after successful Hive login
  const handleLogin = async (result) => {
    try {
      console.log("✅ Hive login result:", result);

      const username = result?.username;
      const pubkey = result?.publicKey;
      const challenge = result?.result;

      const success = await loginWithDistriator(username, pubkey, proof, challenge);
      if (success) navigate("/dashboard");
    } catch (err) {
      console.error("Hive login failed:", err);
    }
  };

  const handleButtonClick = () => {
    if (user) {
      navigate("/dashboard");
    } else {
      setModalDisplayed(true);
    }
  };

  // Proper logout
  const handleLogout = () => {
  try {
    // Log out from Hive/Aioha
    if (typeof logout === "function") {
      logout();
    }

    // Remove stored access token
    if (localStorage.getItem("accessToken")) {
      localStorage.removeItem("accessToken");
    }

    // Close modal if open
    setModalDisplayed(false);

    console.log("User logged out successfully.");
  } catch (error) {
    console.error("Error during logout:", error);
  }
};
  

  return (
    <>
      <div className="flex flex-col gap-6 items-center justify-center min-h-screen bg-base-200 p-4">
        <h1 className="text-3xl font-bold text-center text-primary">
          {user ? `Welcome, ${user.username || user}` : "Connect Your Hive Wallet"}
        </h1>

        <div className="flex gap-4">
          <button
            onClick={handleButtonClick}
            className="btn btn-primary px-8 py-3 text-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200"
          >
            {user ? "Go to Dashboard" : "Connect Wallet"}
          </button>

          {user && (
            <button
              onClick={handleLogout}
              className="btn btn-outline btn-error px-8 py-3 text-lg font-semibold shadow-md hover:shadow-lg transition-all duration-200"
            >
              Logout
            </button>
          )}
        </div>
      </div>

      {/* Hive Wallet Modal */}
      <AiohaModal
        displayed={modalDisplayed}
        loginOptions={{
          msg: proof,
          keyType: KeyTypes.Posting,
        }}
        onLogin={handleLogin}
        onClose={() => setModalDisplayed(false)}
      />
    </>
  );
};





























