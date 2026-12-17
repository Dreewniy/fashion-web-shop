import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/LoginContext";
import premiumModel from "../assets/premiumImg/premiumModel.png";
import "./Login.css";


// =========================================
// ГЛАЗОК У ПАРОЛЯ
// =========================================

function PasswordInput({ value, onChange, placeholder, autoComplete, minLength }) {
    const [show, setShow] = useState(false);

    return (
        <div className="auth__password">
            <input
                className="auth__input"
                type={show ? "text" : "password"}
                placeholder={placeholder}
                autoComplete={autoComplete}
                minLength={minLength}
                value={value}
                onChange={onChange}
                required
            />
            <button
                type="button"
                className="auth__eye"
                onClick={() => setShow(v => !v)}
                aria-label={show ? "Hide password" : "Show password"}
            >
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
                    <circle cx="12" cy="12" r="3" />
                    {show && <line x1="3" y1="3" x2="21" y2="21" />}
                </svg>
            </button>
        </div>
    );
}

// =========================================
// ТАЙМЕР ОБРАТНОГО ОТСЧЁТА
// =========================================

function useCountdown() {
    const [endsAt, setEndsAt] = useState(0);
    const [left, setLeft] = useState(0);

    useEffect(() => {
        const tick = () =>
            setLeft(Math.max(0, Math.ceil((endsAt - Date.now()) / 1000)));
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, [endsAt]);

    return [left, seconds => setEndsAt(Date.now() + seconds * 1000)];
}

const formatTime = s =>
    `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// =========================================
// AUTH SHELL
// =========================================

function AuthShell({ children }) {
    return (
        <main className="auth">

            <aside className="auth__brand">

                <img
                    className="auth__cast auth__cast--soft"
                    src={premiumModel}
                    alt=""
                    aria-hidden="true"
                />

                <img
                    className="auth__cast auth__cast--sharp"
                    src={premiumModel}
                    alt=""
                    aria-hidden="true"
                />

                <div className="auth__floor-shadow" aria-hidden="true" />

                <img
                    className="auth__image"
                    src={premiumModel}
                    alt=""
                    aria-hidden="true"
                />

                <h2 className="auth__logo">SAKO</h2>

                <p className="auth__tagline">
                    Fashion that moves with you.
                </p>

            </aside>

            <section className="auth__panel">
                <div className="auth__box">
                    {children}
                </div>
            </section>

        </main>
    );
}

// =========================================
// LOGIN
// =========================================

function Login() {

    const {
        user,
        loading,
        pending,
        startSignUp,
        verifyCode,
        resendCode,
        signIn,
        signOut,
        deleteAccount,
        cancelSignUp,
    } = useContext(AuthContext);

    const [mode, setMode] = useState("signin");
    const [step, setStep] = useState("form");

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [codeInput, setCodeInput] = useState("");
    const [error, setError] = useState("");

    const [showDelete, setShowDelete] = useState(false);
    const [deletePassword, setDeletePassword] = useState("");

    // таймеры: жизнь кода (5 минут) и пауза перед повторной отправкой (60 сек)
    const [codeLeft, startCodeTimer] = useCountdown();
    const [resendLeft, startResendTimer] = useCountdown();

    // =========================================
    // CHANGE AUTH MODE
    // =========================================

    function goMode(next) {
        setMode(next);
        setStep("form");
        setError("");
    }

    // =========================================
    // SIGN IN
    // =========================================

    async function handleSignIn(e) {
        e.preventDefault();

        const result = await signIn({ email, password });

        if (!result.ok) {
            setError(result.error);
            return;
        }

        setError("");
    }

    // =========================================
    // SIGN UP
    // =========================================

    async function handleSignUp(e) {
        e.preventDefault();

        const result = await startSignUp({ name, email, phone, password });

        if (!result.ok) {
            setError(result.error);
            return;
        }

        startCodeTimer(result.expiresIn);
        startResendTimer(result.resendIn);

        setError("");
        setStep("code");
    }

    // =========================================
    // VERIFY CODE
    // =========================================

    async function handleCode(e) {
        e.preventDefault();

        const result = await verifyCode(codeInput);

        if (!result.ok) {
            setError(result.error);
            return;
        }

        const login = await signIn({ email, password });

        if (!login.ok) {
            setError(login.error);
            setMode("signin");
            setStep("form");
            return;
        }

        setError("");
    }

    // =========================================
    // RESEND CODE
    // =========================================

    async function handleResend() {
        setError("");

        const result = await resendCode();

        if (result.resendIn) startResendTimer(result.resendIn);

        if (!result.ok) {
            setError(result.error);
            return;
        }

        startCodeTimer(result.expiresIn);
        setCodeInput("");
    }

    // =========================================
    // GO BACK
    // =========================================

    function goBack() {
        cancelSignUp();
        setCodeInput("");
        setError("");
        setStep("form");
    }

    // =========================================
    // DELETE ACCOUNT
    // =========================================

    async function handleDelete(e) {
        e.preventDefault();

        const result = await deleteAccount(deletePassword);

        if (!result.ok) {
            setError(result.error);
            return;
        }

        setDeletePassword("");
        setShowDelete(false);
        setError("");
    }

    // =========================================
    // LOADING
    // =========================================

    if (loading) {
        return (
            <AuthShell>
                <p className="auth__muted">Loading...</p>
            </AuthShell>
        );
    }

    // =========================================
    // LOGGED IN USER
    // =========================================

    if (user) {
        return (
            <AuthShell>

                <div className="auth__avatar" aria-hidden="true">
                    {user.name[0].toUpperCase()}
                </div>

                <h1 className="auth__title">Welcome, {user.name}</h1>

                <p className="auth__muted">{user.email}</p>

                <div className="auth__actions">

                    <button
                        type="button"
                        className="auth__btn"
                        onClick={signOut}
                    >
                        LOG OUT
                    </button>

                    {!showDelete ? (

                        <button
                            type="button"
                            className="auth__link auth__link--danger"
                            onClick={() => setShowDelete(true)}
                        >
                            Delete account
                        </button>

                    ) : (

                        <form className="auth__form" onSubmit={handleDelete}>

                            <p className="auth__hint">
                                Enter your password to delete the account.
                                This cannot be undone.
                            </p>

                            <PasswordInput
                                placeholder="Password"
                                autoComplete="current-password"
                                value={deletePassword}
                                onChange={e => setDeletePassword(e.target.value)}
                            />

                            {error && (
                                <p className="auth__error" role="alert">
                                    {error}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="auth__btn auth__btn--danger"
                            >
                                DELETE FOR GOOD
                            </button>

                            <button
                                type="button"
                                className="auth__link"
                                onClick={() => {
                                    setShowDelete(false);
                                    setError("");
                                }}
                            >
                                Cancel
                            </button>

                        </form>

                    )}

                </div>

            </AuthShell>
        );
    }

    // =========================================
    // VERIFICATION CODE
    // =========================================

    if (mode === "signup" && step === "code") {
        return (
            <AuthShell>

                <h1 className="auth__title">Enter code</h1>

                <p className="auth__hint">
                    We sent a 6-digit code to {pending?.email}
                </p>

                <p className="auth__hint">
                    {codeLeft > 0
                        ? `Code expires in ${formatTime(codeLeft)}`
                        : "Code expired. Request a new one"}
                </p>

                <form className="auth__form" onSubmit={handleCode}>

                    <input
                        className="auth__input auth__input--code"
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        maxLength={6}
                        placeholder="000000"
                        aria-label="6-digit code"
                        value={codeInput}
                        onChange={e => setCodeInput(e.target.value)}
                        required
                    />

                    {error && (
                        <p className="auth__error" role="alert">
                            {error}
                        </p>
                    )}

                    <button type="submit" className="auth__btn">
                        VERIFY
                    </button>

                </form>

                <button
                    type="button"
                    className="auth__link"
                    onClick={handleResend}
                    disabled={resendLeft > 0}
                >
                    {resendLeft > 0
                        ? `Resend code in ${resendLeft}s`
                        : "Resend code"}
                </button>

                <button
                    type="button"
                    className="auth__link"
                    onClick={goBack}
                >
                    ← Change my data
                </button>

            </AuthShell>
        );
    }

    // =========================================
    // SIGN IN / SIGN UP
    // =========================================

    const isSignUp = mode === "signup";

    return (
        <AuthShell>

            <div className="auth__tabs" role="tablist">

                <button
                    type="button"
                    role="tab"
                    aria-selected={!isSignUp}
                    className={`auth__tab ${!isSignUp ? "is-active" : ""}`}
                    onClick={() => goMode("signin")}
                >
                    SIGN IN
                </button>

                <button
                    type="button"
                    role="tab"
                    aria-selected={isSignUp}
                    className={`auth__tab ${isSignUp ? "is-active" : ""}`}
                    onClick={() => goMode("signup")}
                >
                    SIGN UP
                </button>

            </div>

            <form
                className="auth__form"
                onSubmit={isSignUp ? handleSignUp : handleSignIn}
            >

                {isSignUp && (
                    <input
                        className="auth__input"
                        type="text"
                        placeholder="Name"
                        autoComplete="name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        required
                    />
                )}

                <input
                    className="auth__input"
                    type="email"
                    placeholder="Email"
                    autoComplete="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                />

                {isSignUp && (
                    <input
                        className="auth__input"
                        type="tel"
                        placeholder="Phone, e.g. +37455123456"
                        autoComplete="tel"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        required
                    />
                )}

                <PasswordInput
                    placeholder={isSignUp ? "Password, 6+ characters" : "Password"}
                    autoComplete={isSignUp ? "new-password" : "current-password"}
                    minLength={isSignUp ? 6 : undefined}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />

                {error && (
                    <p className="auth__error" role="alert">
                        {error}
                    </p>
                )}

                <button type="submit" className="auth__btn">
                    {isSignUp ? "SEND CODE" : "SIGN IN"}
                </button>

            </form>

        </AuthShell>
    );
}

export default Login;