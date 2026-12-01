import { useState } from 'react';
import { supabase } from './supabaseClient';
import './Login.css';

function ResetPassword({ theme = 'dark', setTheme }) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  async function handleReset(e) {
    e.preventDefault();
    setError('');

    if (password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({ password });

      if (error) {
        setError(error.message);
      } else {
        setSuccess(true);
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function returnToLogin() {
    setLoading(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      setError(error.message);
      setLoading(false);
    }
  }

  return (
    <div className="login-page">
      <button
        type="button"
        className="theme-toggle login-theme-toggle"
        onClick={() =>
          setTheme?.((current) =>
            current === 'dark' ? 'light' : 'dark'
          )
        }
      >
        <span>{theme === 'dark' ? '☀' : '☾'}</span>
        <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
      </button>

      <div className="login-card">
        <div className="login-logo">
          <div className="login-logo-icon">L</div>
          <span>LearnFlow</span>
        </div>

        {success ? (
          <>
            <div className="login-heading">
              <h1>Password updated!</h1>
              <p>Your password has been changed successfully.</p>
            </div>

            <div className="login-success">
              Your new password is ready to use. Please sign in again.
            </div>

            <button
              type="button"
              className="login-button"
              onClick={returnToLogin}
              disabled={loading}
            >
              {loading ? 'Please wait...' : 'Return to sign in'}
            </button>
          </>
        ) : (
          <>
            <div className="login-heading">
              <h1>Create new password</h1>
              <p>Choose a new password for your LearnFlow account.</p>
            </div>

            <form className="login-form" onSubmit={handleReset}>
              <div className="login-form-group">
                <label htmlFor="new-password">New password</label>
                <input
                  id="new-password"
                  type="password"
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  minLength={8}
                  required
                />
              </div>

              <div className="login-form-group">
                <label htmlFor="confirm-password">
                  Confirm new password
                </label>
                <input
                  id="confirm-password"
                  type="password"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  autoComplete="new-password"
                  minLength={8}
                  required
                />
              </div>

              {error && (
                <div className="login-error" role="alert">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="login-button"
                disabled={loading}
              >
                {loading ? 'Updating password...' : 'Update password'}
              </button>
            </form>
          </>
        )}

        <div className="login-footer">
          Private learning space for your group
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;