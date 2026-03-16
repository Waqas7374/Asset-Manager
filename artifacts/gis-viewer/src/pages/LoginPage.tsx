import { useState, useEffect } from "react";
import { Globe, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { login, clearError } from "@/store/authSlice";

export function LoginPage() {
  const dispatch = useAppDispatch();
  const error = useAppSelector(s => s.auth.error);
  const savedWorkspace = useAppSelector(s => s.auth.savedWorkspace);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password) return;
    setLoading(true);
    // Simulate brief async delay so it feels like an API call
    await new Promise(r => setTimeout(r, 600));
    dispatch(login({ username: username.trim(), password }));
    setLoading(false);
  };

  return (
    <div className="min-h-screen w-screen flex items-center justify-center bg-[#0a1628] relative overflow-hidden">
      {/* Background grid glow */}
      <div className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 40%, rgba(59,130,246,0.3) 0%, transparent 60%),
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: "100% 100%, 40px 40px, 40px 40px",
        }}
      />

      {/* Card */}
      <div className="relative z-10 w-full max-w-sm mx-4">
        {/* Logo + title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-600/20 border border-blue-500/30 mb-4 backdrop-blur-sm">
            <Globe size={28} className="text-blue-400" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">GeoVision</h1>
          <p className="text-sm text-blue-300/70 mt-1">3D GIS Intelligence Platform</p>
        </div>

        {/* Saved workspace banner */}
        {savedWorkspace && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-blue-500/10 border border-blue-500/20 backdrop-blur-sm">
            <p className="text-xs text-blue-300 text-center">
              You have a saved workspace from{" "}
              <span className="font-semibold">
                {new Date(savedWorkspace.savedAt).toLocaleDateString()}
              </span>
              . Sign in to restore it.
            </p>
          </div>
        )}

        {/* Form card */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username */}
            <div>
              <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-1.5">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={e => { setUsername(e.target.value); dispatch(clearError()); }}
                placeholder="Enter your username"
                autoFocus
                autoComplete="username"
                className={`
                  w-full px-4 py-3 rounded-xl text-sm text-white placeholder:text-white/30
                  bg-white/8 border transition-all outline-none
                  focus:bg-white/12 focus:border-blue-500/60
                  ${error ? "border-red-500/50" : "border-white/15"}
                `}
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-white/60 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={e => { setPassword(e.target.value); dispatch(clearError()); }}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className={`
                    w-full px-4 py-3 pr-11 rounded-xl text-sm text-white placeholder:text-white/30
                    bg-white/8 border transition-all outline-none
                    focus:bg-white/12 focus:border-blue-500/60
                    ${error ? "border-red-500/50" : "border-white/15"}
                  `}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-red-500/10 border border-red-500/25">
                <AlertCircle size={13} className="text-red-400 flex-shrink-0" />
                <p className="text-xs text-red-400">{error}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !username.trim() || !password}
              className="
                w-full py-3 rounded-xl text-sm font-bold text-white uppercase tracking-widest
                bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed
                transition-all shadow-lg shadow-blue-900/30 mt-2
                flex items-center justify-center gap-2
              "
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                    <path className="opacity-80" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Signing in...
                </>
              ) : "Sign In"}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-white/25 mt-6">
          GeoVision Platform · Secure Access
        </p>
      </div>
    </div>
  );
}
