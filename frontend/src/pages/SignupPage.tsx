import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Loader2, Lock, Mail, User as UserIcon } from "lucide-react";
import AuthShell from "../components/AuthShell";
import { useAuth } from "../context/AuthContext";

const ACCENT = "#5E0ED7";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    try {
      await signup(name, email, password);
      navigate("/roadmaps/new", { replace: true });
    } catch {
      setError("Could not create your account. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Start building your personalized career roadmap."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold" style={{ color: ACCENT }}>
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <Field
          icon={<UserIcon className="h-4 w-4" />}
          type="text"
          label="Full name"
          placeholder="Ada Lovelace"
          value={name}
          onChange={setName}
        />
        <Field
          icon={<Mail className="h-4 w-4" />}
          type="email"
          label="Email"
          placeholder="you@example.com"
          value={email}
          onChange={setEmail}
        />
        <Field
          icon={<Lock className="h-4 w-4" />}
          type="password"
          label="Password"
          placeholder="At least 6 characters"
          value={password}
          onChange={setPassword}
        />

        {error && <p className="text-sm text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold uppercase tracking-widest text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          style={{ backgroundColor: ACCENT }}
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          {loading ? "Creating account" : "Create Account"}
        </button>
      </form>
    </AuthShell>
  );
}

function Field({
  icon,
  label,
  type,
  placeholder,
  value,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-widest text-white/70">
        {label}
      </span>
      <span className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/40 px-4 py-3 transition-colors focus-within:border-white/30">
        <span className="text-white/40">{icon}</span>
        <input
          required
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-sm text-white placeholder:text-white/30 focus:outline-none"
        />
      </span>
    </label>
  );
}
