import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("admin@lumina.studio");
  const [password, setPassword] = useState("lumina");
  const [err, setErr] = useState("");

  async function submit(e) {
    e.preventDefault();
    setErr("");
    try {
      const data = await api.login(email, password);
      localStorage.setItem("lumina-auth", JSON.stringify(data));
      nav("/w/elena-and-james/admin");
    } catch (ex) {
      setErr(ex.message);
    }
  }

  return (
    <div className="login-wrap">
      <form className="login-card" onSubmit={submit}>
        <div className="eyebrow">Lumina</div>
        <h1>Studio desk</h1>
        <div className="field">
          <label>Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="field">
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {err && <p className="notice">{err}</p>}
        <button className="btn" type="submit" style={{ width: "100%" }}>Enter</button>
        <p className="muted" style={{ marginTop: 16, color: "rgba(255,255,255,0.7)" }}>
          Demo credentials are prefilled.
        </p>
      </form>
    </div>
  );
}
