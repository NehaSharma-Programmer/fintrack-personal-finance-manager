import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import api from "../services/api";

function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [status, setStatus] = useState<"verifying" | "success" | "error">("verifying");
  const [message, setMessage] = useState("Verifying your email address...");

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setMessage("No verification token found in URL.");
      return;
    }

    const doVerify = async () => {
      try {
        const response = await api.get(`/auth/verify-email?token=${token}`);
        if (response.data?.success) {
          setStatus("success");
          setMessage(response.data.message || "Email verified successfully!");
        } else {
          setStatus("error");
          setMessage(response.data?.message || "Email verification failed.");
        }
      } catch (err: any) {
        console.error(err);
        setStatus("error");
        setMessage(err.response?.data?.message || "Verification link is invalid or has expired.");
      }
    };

    doVerify();
  }, [token]);

  return (
    <div style={{ maxWidth: 500, margin: "60px auto", padding: 20, textAlign: "center" }}>
      <h1>Email Verification</h1>

      {status === "verifying" && <p>⏳ {message}</p>}
      {status === "success" && (
        <div>
          <p style={{ color: "green", fontSize: "1.1rem" }}>✅ {message}</p>
          <p style={{ marginTop: 20 }}>
            <Link to="/">Click here to Login</Link>
          </p>
        </div>
      )}
      {status === "error" && (
        <div>
          <p style={{ color: "red", fontSize: "1.1rem" }}>❌ {message}</p>
          <p style={{ marginTop: 20 }}>
            <Link to="/">Return to Login</Link>
          </p>
        </div>
      )}
    </div>
  );
}

export default VerifyEmail;
