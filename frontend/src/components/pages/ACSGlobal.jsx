import axios from "axios";
import {
  AlertTriangle,
  BarChart3,
  Globe,
  Shield,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import { UserContext } from "../../../context/NewContext.jsx";

const ECSGlobal = () => {
  const [G, setG] = useState("");
  const [P, setP] = useState("");
  const [A, setA] = useState("");
  const [ecsGlobalResult, setEcsGlobalResult] = useState(null);
  const [riskLevel, setRiskLevel] = useState("");
  const [error, setError] = useState("");
  const [isCalculating, setIsCalculating] = useState(false);

  const {user} = useContext(UserContext);

  const navigate = useNavigate();

  const calculateECSGlobal = async () => {
    setError("");
    setEcsGlobalResult(null);
    setRiskLevel("");

    const gini = parseFloat(G);
    const population = parseFloat(P);
    const area = parseFloat(A);

    if (isNaN(gini) || isNaN(population) || isNaN(area)) {
      setError("Gini, Population, and Area must be valid numbers.");
      return;
    }

    if (gini < 0 || gini > 1) {
      setError("Gini Index must be between 0 and 1.");
      return;
    }

    if (population <= 0 || area <= 0) {
      setError("Population and Area must be greater than 0.");
      return;
    }

    setIsCalculating(true);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("Please log in first.");
        setIsCalculating(false);
        return;
      }

      const res = await axios.post(
        "http://localhost:3000/api/ecs-global/calculate-ecs-global",
        { G: gini, P: population, A: area,    email: user?.email },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      let ECS_Global = parseFloat(res.data.ECS_Global);
      if (isNaN(ECS_Global)) {
        const D = population / area;
        ECS_Global = (1 - gini) ** 2 / D; // fallback
      }
      ECS_Global = parseFloat(ECS_Global.toFixed(4));
      setEcsGlobalResult(ECS_Global);

      if (ECS_Global <= 0.001) setRiskLevel("HIGH RISK");
      else if (ECS_Global <= 0.01) setRiskLevel("MODERATE RISK");
      else if (ECS_Global <= 0.05) setRiskLevel("LOW RISK");
      else setRiskLevel("NO RISK");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "Error calculating ECS Global");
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
          message: "Critical inequality detected",
          illustration: "🚨",
        };
      case "MODERATE RISK":
        return {
          textColor: "text-orange-400",
          bgColor: "bg-orange-900/70",
          borderColor: "border-orange-600/40",
          icon: <TrendingDown className="w-12 h-12" />,
          message: "Moderate economic inequality",
          illustration: "⚠️",
        };
      case "LOW RISK":
        return {
          textColor: "text-green-400",
          bgColor: "bg-green-900/70",
          borderColor: "border-green-600/40",
          icon: <TrendingUp className="w-12 h-12" />,
          message: "Favorable economic balance",
          illustration: "📈",
        };
      case "NO RISK":
        return {
          textColor: "text-cyan-400",
          bgColor: "bg-cyan-900/70",
          borderColor: "border-cyan-600/40",
          icon: <Shield className="w-12 h-12" />,
          message: "Optimal global economic security",
          illustration: "🛡️",
        };
      default:
        return null;
    }
  };

  const riskData = getRiskData();

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <Navbar />
      <div className="flex flex-col items-center p-4 w-full max-w-5xl mx-auto mt-4">
        <div className="text-center mb-4">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl mb-2 shadow-lg shadow-cyan-500/30">
            <Globe className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">
            Global Economic Security
          </h1>
          <p className="text-gray-400 text-sm">
            Analyze inequality & population impact
          </p>
        </div>

        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Input Section */}
          <div className="bg-gray-800/70 backdrop-blur-sm p-4 rounded-2xl shadow-xl border border-gray-700/50">
            <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-purple-400" /> Global Metrics
            </h2>

            <div className="space-y-3">
              <div>
                <label className="flex items-center gap-2 text-gray-300 font-semibold mb-1 text-sm">
                  <BarChart3 className="w-4 h-4 text-purple-400" />
                  Gini Index (0–1)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="1"
                  value={G}
                  onChange={(e) => setG(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-gray-900 border border-gray-600 text-white placeholder-gray-500 text-sm"
                  placeholder="e.g., 0.35"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-gray-300 font-semibold mb-1 text-sm">
                  <Users className="w-4 h-4 text-indigo-400" />
                  Population
                </label>
                <input
                  type="number"
                  value={P}
                  onChange={(e) => setP(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-gray-900 border border-gray-600 text-white placeholder-gray-500 text-sm"
                  placeholder="e.g., 5000000"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-gray-300 font-semibold mb-1 text-sm">
                  <Users className="w-4 h-4 text-indigo-400" />
                  Area (km²)
                </label>
                <input
                  type="number"
                  value={A}
                  onChange={(e) => setA(e.target.value)}
                  className="w-full p-2.5 rounded-lg bg-gray-900 border border-gray-600 text-white placeholder-gray-500 text-sm"
                  placeholder="e.g., 1200"
                />
              </div>

              <button
                onClick={calculateECSGlobal}
                disabled={isCalculating}
                className="w-full bg-gradient-to-r cursor-pointer from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold py-2 rounded-lg transition-all shadow-lg disabled:cursor-not-allowed text-sm"
              >
                {isCalculating ? "Analyzing…" : "Calculate Global ECS"}
              </button>

              <button
                onClick={() => navigate(-1)}
                className="w-full cursor-pointer bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 rounded-lg transition-all shadow-lg text-sm mt-2"
              >
                ⬅ Back
              </button>


              {error && (
                <div className="bg-red-900/70 border border-red-600 text-red-400 p-2 rounded-lg text-sm mt-2 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" /> {error}
                </div>
              )}
            </div>
          </div>

          {/* Results Section */}
          <div className="bg-gray-800/70 backdrop-blur-sm p-4 rounded-2xl shadow-xl border border-gray-700/50 flex flex-col items-center justify-center">
            {ecsGlobalResult !== null && riskData ? (
              <>
                <h2 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-purple-400" /> Global Analysis
                </h2>
                <div className={`${riskData.bgColor} rounded-2xl p-4 text-center border ${riskData.borderColor} w-full`}>
                  <div className="text-3xl mb-2">{riskData.illustration}</div>
                  <div className={`${riskData.textColor} mb-2`}>{riskData.icon}</div>
                  <p className="text-gray-400 text-xs mb-1">ECS Score</p>
                  <p className="text-3xl font-bold text-white mb-2">{ecsGlobalResult}</p>
                  <div className={`inline-block px-3 py-1 rounded-full bg-black/30 border ${riskData.borderColor} mb-2`}>
                    <p className={`text-sm font-bold ${riskData.textColor}`}>{riskLevel}</p>
                  </div>
                  <p className="text-gray-300 text-sm">{riskData.message}</p>
                </div>
              </>
            ) : (
              <div className="text-center text-gray-500 py-12">
                <Globe className="w-12 h-12 opacity-20 mx-auto mb-2" />
                <p className="text-sm font-semibold">Awaiting Global Data</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ECSGlobal;
