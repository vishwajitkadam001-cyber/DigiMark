// src/hooks/useApiCallHooks.js
import axios from "axios";
import { useState } from "react";

const useApiCallHooks = () => {
  const apiUrl = "http://192.168.1.26:8000/api/v1/"; // ✅ check your backend port (8000 for Laravel)

  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [statusCode, setStatusCode] = useState(null);

  const callAPI = async (type, apiName, params = {}) => {
    setLoading(true);
    setError(null);

    try {
      let res;

      if (type.toLowerCase() === "get") {
        res = await axios.get(apiUrl + apiName, { params });
      } else {
        res = await axios[type](apiUrl + apiName, params);
      }

      setResponse(res.data);
      setStatusCode(res.status || 200);
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Something went wrong"
      );
      setStatusCode(err.response?.status || 500);
    } finally {
      setLoading(false);
    }
  };

  return [response, loading, error, callAPI, statusCode];
};

export default useApiCallHooks;
