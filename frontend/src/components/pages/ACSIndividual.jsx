import { TrendingDown, TrendingUp, AlertTriangle, Shield, DollarSign, Users, Briefcase, ArrowLeft } from "lucide-react";
import { useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { UserContext } from "../../../context/NewContext.jsx";

const ECSIndividual = () => {
  const [Ts, setTs] = useState("");
  const [Jr, setJr] = useState("");
  const [Fm, setFm] = useState("");
  const [ecsResult, setEcsResult] = useState(null);
  const [riskLevel, setRiskLevel] = useState("");
  const [error, setError] = useState("");
  const [isCalculating, setIsCalculating] = useState(false);


  const {user} = useContext(UserContext);

  const navigate = useNavigate();

  const calculateECS = async () => {
    setError("");
    if (!Ts || !Jr || !Fm) {
      setError("All fields are required!");
      return;
    }

    setIsCalculating(true);

    try {
      const token = localStorage.getItem("token");
      const userId = localStorage.getItem("userId");

      const res = await axios.post(
        "http://localhost:3000/api/ecs/calculate-ecs",
        { userId, Ts, Jr, Fm, email: user?.email, },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const ECS = parseFloat(res.data.ECS.toFixed(3));
      setEcsResult(ECS);

      if (ECS <= 0.2) setRiskLevel("HIGH RISK");
      else if (ECS <= 0.5) setRiskLevel("MODERATE RISK");
      else if (ECS <= 0.8) setRiskLevel("LOW RISK");
      else setRiskLevel("NO RISK");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "Error calculating ECS");
    } finally {
      setIsCalculating(false);
    }
  };

  const getRiskData = () => {
    switch (riskLevel) {
      case "HIGH RISK":
        return {
          textColor: "text-red-400",
          bgColor: "bg-red-900/70",
          borderColor: "border-red-600/40",
          icon: <AlertTriangle className="w-12 h-12" />,
          message: "Immediate attention required",
          illustration: "🚨",
        };
      case "MODERATE RISK":
        return {
          textColor: "text-orange-400",
          bgColor: "bg-orange-900/70",
          borderColor: "border-orange-600/40",
          icon: <TrendingDown className="w-12 h-12" />,
          message: "Monitor your financial situation",
          illustration: "⚠️",
        };
      case "LOW RISK":
        return {
          textColor: "text-green-400",
          bgColor: "bg-green-900/70",
          borderColor: "border-green-600/40",
          icon: <TrendingUp className="w-12 h-12" />,
          message: "Good economic stability",
          illustration: "📈",
        };
      case "NO RISK":
        return {
          textColor: "text-cyan-400",
          bgColor: "bg-cyan-900/70",
          borderColor: "border-cyan-600/40",
          icon: <Shield className="w-12 h-12" />,
          message: "Excellent financial security",
          illustration: "🛡️",
        };
      default:
        return null;
    }
  };

  const riskData = getRiskData();

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Page Content */}
      <div className="flex flex-col items-center p-4 w-full max-w-5xl mx-auto mt-4">
        {/* Header */}
        <div className="text-center mb-4">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-2 shadow-lg shadow-blue-500/30">
            <DollarSign className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">Economic Security Index</h1>
          <p className="text-gray-400 text-sm">Calculate your individual financial stability score</p>
        </div>

        {/* Input + Result */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Input Section */}
          <div className="bg-gray-800/70 backdrop-blur-sm p-4 rounded-2xl shadow-xl border border-gray-700/50">
            <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-blue-400" /> Input Parameters
            </h2>

            <div className="space-y-3">
              <div>
                <label className="flex items-center gap-2 text-gray-300 font-semibold mb-1 text-sm">
                  <DollarSign className="w-4 h-4 text-blue-400" /> Total Monthly Salary
                </label>
                <input
                  type="number"
                  value={Ts}
                  onChange={(e) => setTs(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-gray-900 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 placeholder-gray-500 text-sm"
                  placeholder="e.g., 50000"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-gray-300 font-semibold mb-1 text-sm">
                  <AlertTriangle className="w-4 h-4 text-orange-400" /> Job Risk Factor (0–1)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={Jr}
                  onChange={(e) => setJr(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-gray-900 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 placeholder-gray-500 text-sm"
                  placeholder="e.g., 0.3"
                />
                <p className="text-xs text-gray-500 mt-0.5">0 = Very Secure | 1 = Very Risky</p>
              </div>

              <div>
                <label className="flex items-center gap-2 text-gray-300 font-semibold mb-1 text-sm">
                  <Users className="w-4 h-4 text-purple-400" /> Number of Family Members
                </label>
                <input
                  type="number"
                  value={Fm}
                  onChange={(e) => setFm(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-gray-900 border border-gray-600 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 placeholder-gray-500 text-sm"
                  placeholder="e.g., 4"
                />
              </div>

              <button
                onClick={calculateECS}
                disabled={isCalculating}
                className="w-full bg-gradient-to-r cursor-pointer from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-2 rounded-lg transition-all shadow-lg disabled:cursor-not-allowed text-sm"
              >
                {isCalculating ? "Calculating..." : "Calculate ECS Score"}
              </button>

              <button
                onClick={() => navigate(-1)}
                className="w-full bg-gray-700 cursor-pointer hover:bg-gray-600 text-white font-bold py-2 rounded-lg transition-all shadow-lg text-sm flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>

              {error && (
                <div className="bg-red-900/70 border border-red-600 text-red-400 p-2 rounded-lg flex items-center gap-2 text-sm">
                  <AlertTriangle className="w-4 h-4" /> {error}
                </div>
              )}
            </div>
          </div>

          {/* Results Section */}
          <div className="bg-gray-800/70 backdrop-blur-sm p-4 rounded-2xl shadow-xl border border-gray-700/50 flex flex-col items-center justify-center">
            {ecsResult !== null && riskData ? (
              <>
                <h2 className="text-lg font-bold text-white mb-3">Your Results</h2>

                <div className={`${riskData.bgColor} rounded-2xl p-4 border ${riskData.borderColor} flex flex-col items-center justify-center w-full`}>
                  <div className="text-3xl mb-2">{riskData.illustration}</div>
                  <div className={`${riskData.textColor} mb-2`}>{riskData.icon}</div>
                  <p className="text-gray-400 text-xs mb-1">ECS Score</p>
                  <p className="text-3xl font-bold text-white mb-2">{ecsResult}</p>
                  <div className={`inline-block px-3 py-1 rounded-full bg-black/30 border ${riskData.borderColor} mb-2`}>
                    <p className={`text-sm font-bold ${riskData.textColor}`}>{riskLevel}</p>
                  </div>
                  <p className="text-gray-300 text-sm">{riskData.message}</p>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center text-center text-gray-500 py-12">
                <div className="w-20 h-20 rounded-full bg-gray-700/30 flex items-center justify-center mb-2">
                  <TrendingUp className="w-10 h-10 opacity-30" />
                </div>
                <p className="text-sm font-semibold">Enter your details and calculate</p>
                <p className="text-xs mt-1">Your ECS score will appear here</p>
              </div>
            )}
          </div>
        </div>

        {/* Info Footer */}
        <div className="mt-4 text-center max-w-3xl w-full">
          <div className="bg-gray-800/30 backdrop-blur-sm rounded-lg p-2 border border-gray-700/30">
            <p className="text-gray-400 text-xs leading-relaxed">
              The Economic Security Index measures your financial stability based on income, job security, and family responsibilities.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ECSIndividual;
