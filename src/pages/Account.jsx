
import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../firebase";

export default function Account({ signup = false }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function getErrorMessage(error) {
    switch (error.code) {
      case "auth/invalid-email":
        return "Please enter a valid email address.";
      case "auth/email-already-in-use":
        return "An account already exists with this email.";
      case "auth/invalid-credential":
      case "auth/wrong-password":
      case "auth/user-not-found":
        return "Incorrect email or password.";
      case "auth/weak-password":
        return "Your password does not meet the security requirements.";
      case "auth/too-many-requests":
        return "Too many attempts. Please try again later.";
      case "auth/network-request-failed":
        return "Check your internet connection and try again.";
      default:
        return "Something went wrong. Please try again.";
    }
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (signup && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setBusy(true);

    try {
      if (signup) {
        await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );
      } else {
        await signInWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );
      }
    } catch (error) {
      setError(getErrorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  async function resetPassword() {
    setError("");
    setSuccess("");

    const emailInput = document.getElementById("email");

    if (!emailInput.reportValidity()) {
      return;
    }

    setBusy(true);

    const resetMessage =
      "If an account exists with this email, a password reset link will be sent. Please check your inbox and spam folder.";

    try {
      await sendPasswordResetEmail(auth, email.trim());
      setSuccess(resetMessage);
    } catch (error) {
      if (error.code === "auth/user-not-found") {
        setSuccess(resetMessage);
      } else {
        setError(getErrorMessage(error));
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="login account-page">
      <h2>{signup ? "Create an Account" : "Welcome Back"}</h2>

      <p className="account-description">
        {signup
          ? "Create an account to discover and save your favorite parks."
          : "Log in to explore, save, and plan your next adventure."}
      </p>

      <form onSubmit={submit}>
        <label htmlFor="email">Email Address</label>

        <input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Password</label>

        <input
          id="password"
          name="password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          minLength={6}
          autoComplete={
            signup ? "new-password" : "current-password"
          }
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {signup && (
          <>
            <label htmlFor="confirmPassword">
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              placeholder="Confirm your password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              minLength={6}
              required
            />

            <small className="password-hint">
              Password must contain at least 6 characters.
            </small>
          </>
        )}

        <div className="account-options">
          <label className="show-password">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(e) =>
                setShowPassword(e.target.checked)
              }
            />
            Show password
          </label>

          {!signup && (
            <button
              type="button"
              className="forgot-password"
              onClick={resetPassword}
              disabled={busy}
            >
              Forgot Password?
            </button>
          )}
        </div>

        <button
          type="submit"
          className="account-submit"
          disabled={busy}
        >
          {busy
            ? "Please wait..."
            : signup
              ? "Create Account"
              : "Log In"}
        </button>
      </form>

      <div role="status" aria-live="polite">
        {busy && (
          <p className="account-loading">
            Connecting to Firebase...
          </p>
        )}

        {success && (
          <p className="account-success">{success}</p>
        )}
      </div>

      {error && (
        <p className="account-error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}

