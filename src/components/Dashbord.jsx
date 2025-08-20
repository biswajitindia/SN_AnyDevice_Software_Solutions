

import { useEffect, useState } from "react";
import { useAioha } from "@aioha/react-ui";
import { Client } from "@hiveio/dhive";
import { useNavigate } from "react-router-dom";
import CryptoJS from "crypto-js";

const SECRET_KEY = import.meta.env.VITE_SECRET_KEY;
const BASE_URL = import.meta.env.VITE_API_BASE_URL;


const client = new Client(["https://api.hive.blog"]);

function Dashboard() {
  const { user } = useAioha();
  const navigate = useNavigate();
  const [accountData, setAccountData] = useState(null);
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);

  const decryptData = (encrypted) => {
    try {
      const bytes = CryptoJS.AES.decrypt(encrypted, SECRET_KEY);
      const decrypted = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
      // console.log("Decrypted Businesses:", decrypted); // Debug log
      return decrypted;
    } catch (err) {
      console.error("Decryption error:", err);
      return [];
    }
  };

  const fetchBusinesses = async () => {
    try {
      const res = await fetch(`${BASE_URL}/business`);
      if (!res.ok) throw new Error("Failed to fetch business");
      const result = await res.json();
      setBusinesses(decryptData(result.data));
    } catch (err) {
      console.error(err);
      setBusinesses([]);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        if (!user) return;
        const accounts = await client.database.getAccounts([user]);
        if (accounts.length > 0) {
          setAccountData({
            name: accounts[0].name,
            balance: accounts[0].balance,
            post_count: accounts[0].post_count,
            created: accounts[0].created,
          });
        }
        await fetchBusinesses();
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    navigate("/");
  };

  if (!user)
    return <div className="text-center text-gray-600 mt-20">Please connect your wallet first.</div>;
  if (loading)
    return <div className="text-center text-blue-500 mt-20">Loading Dashboard...</div>;
  if (!accountData)
    return <div className="text-center text-red-500 mt-20">Account not found</div>;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-6">
      {/* Header */}
      <header className="flex justify-between items-center mb-10 max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-700"> {accountData.name} Dashboard</h1>
        <button
          onClick={handleLogout}
          className="px-6 py-3 bg-red-500 text-white font-semibold rounded-lg shadow hover:bg-red-600 transition"
        >
          Logout
        </button>
      </header>

      {/* Hive Account Card */}
      <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-6 mb-12 border-t-4 border-blue-400 hover:shadow-2xl transition">
        <h2 className="text-2xl font-semibold text-blue-700 mb-6 text-center">Hive Account Details</h2>
        <div className="space-y-3 text-gray-800">
          <p><span className="font-medium">Username:</span> {accountData.name}</p>
          <p><span className="font-medium">HIVE Balance:</span> {accountData.balance}</p>
          <p><span className="font-medium">Post Count:</span> {Number(accountData.post_count).toLocaleString()}</p>
          <p><span className="font-medium">Account Created:</span> {new Date(accountData.created).toLocaleDateString()}</p>
        </div>
      </div>

      {/* Businesses */}
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-semibold text-blue-700 mb-6 text-center">Your Businesses</h2>
        {businesses.length === 0 ? (
          <p className="text-center text-gray-500">No businesses found.</p>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {businesses.map((biz, idx) => {
                const name = biz.profile.displayName || `Business ${idx + 1}`;
                const owner = biz.distriator.owner || "N/A";
                const type = biz.profile.businessType || "N/A";

              return (
                <li
                  key={biz.id || idx}
                  className="bg-gradient-to-br from-blue-400 to-blue-600 border border-blue-300 rounded-2xl shadow-lg hover:shadow-2xl transition aspect-square flex flex-col justify-center items-center p-5 text-white text-center"
                >
                  <p className="font-bold text-lg">{name}</p>
                  <p className="text-sm mt-1">Owner: {owner}</p>
                  <p className="text-sm mt-1">Type: {type}</p>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
