// src/layouts/Settings.jsx
import React, { useState } from 'react';

export default function Settings({ apiKey, setApiKey, serverUrl }) {
  const [geminiKey, setGeminiKey] = useState('');
  const [twitterCreds, setTwitterCreds] = useState({ consumerKey: '', consumerSecret: '', accessToken: '', accessTokenSecret: '' });
  const [devtoKey, setDevtoKey] = useState('');
  const [linkedinToken, setLinkedinToken] = useState('');
  
  const [loadingProvider, setLoadingProvider] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const saveApiKeyLocally = (keyInput) => {
    const cleanKey = keyInput.trim();
    localStorage.setItem('vibecast_api_key', cleanKey);
    setApiKey(cleanKey);
    setSuccessMsg('Local VibeCast API Key configured.');
  };

  const clearApiKey = () => {
    localStorage.removeItem('vibecast_api_key');
    setApiKey('');
    setSuccessMsg('Disconnected local profile.');
  };

  const handleSaveKeys = async (provider, credentials) => {
    if (!apiKey) {
      setErrorMsg('Configure your local VibeCast API Key first.');
      return;
    }
    setLoadingProvider(provider);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const res = await fetch(`${serverUrl}/api/settings/keys`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-vibecast-api-key': apiKey
        },
        body: JSON.stringify({ provider, credentials })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save credentials.');
      setSuccessMsg(`${provider.toUpperCase()} credentials encrypted and saved.`);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoadingProvider('');
    }
  };

  return (
    <section className="settings-section" id="settings-view">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Developer Integration Settings</h2>
          <p className="section-subtitle">
            Configure your local API credentials securely. All keys are encrypted at rest using AES-256 before storage.
          </p>
        </div>

        {errorMsg && <div className="error-message-box" role="alert">{errorMsg}</div>}
        {successMsg && <div className="success-message-box" role="status">{successMsg}</div>}

        <div className="settings-grid">
          {/* VibeCast Key Manager */}
          <div className="settings-card card-full">
            <h3>Profile Connection</h3>
            <p className="card-desc">Enter your VibeCast API key (generated during signup or from CLI) to link this client.</p>
            {apiKey ? (
              <div className="connected-badge-row">
                <span className="api-key-display">Active Key: <code>{apiKey}</code></span>
                <button onClick={clearApiKey} className="action-btn secondary transition-base">
                  Disconnect Profile
                </button>
              </div>
            ) : (
              <div className="settings-form-row">
                <label htmlFor="input-vc-api-key" className="visually-hidden">VibeCast API Key</label>
                <input 
                  id="input-vc-api-key"
                  type="text" 
                  placeholder="vc_..." 
                  className="settings-input"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') saveApiKeyLocally(e.target.value);
                  }}
                />
                <button 
                  onClick={(e) => {
                    const val = e.target.previousSibling.value;
                    saveApiKeyLocally(val);
                  }}
                  className="cta-btn-sm transition-base"
                >
                  Connect API Key
                </button>
              </div>
            )}
          </div>

          {/* VibeCast CLI Guide */}
          <div className="settings-card card-full cli-guide-card">
            <h3>CLI Integration Guide</h3>
            <p className="card-desc">Follow these steps to connect your local development workflow to the VibeCast web console.</p>
            <div className="cli-guide-steps">
              <div className="cli-step">
                <h4>1. Project Initialization</h4>
                <p>Run the initialization command in your project's root directory to generate the configuration file and register git hooks automatically:</p>
                 <pre className="cli-code-block"><code>npx @peter14l/vibecast init</code></pre>
              </div>
              <div className="cli-step">
                <h4>2. Configure Credentials</h4>
                <p>Ensure your project contains a <code>.vibecastrc</code> configuration file containing your VibeCast API Key:</p>
                <pre className="cli-code-block"><code>{JSON.stringify({ apiKey: apiKey || "YOUR_API_KEY_HERE", serverUrl: serverUrl }, null, 2)}</code></pre>
              </div>
              <div className="cli-step">
                <h4>3. Post-Commit Automation</h4>
                <p>Make a git commit as usual. The pre-configured hook runs automatically on every commit to draft your update:</p>
                <pre className="cli-code-block"><code>git commit -m "feat(auth): add passwordless auth"</code></pre>
              </div>
              <div className="cli-step">
                <h4>4. Manual Vibe Trigger</h4>
                <p>To manually prompt for a "vibe description" or override sync details, run the trigger command directly:</p>
                <pre className="cli-code-block"><code>npx @peter14l/vibecast trigger</code></pre>
              </div>
            </div>
          </div>

          {/* Gemini API Card */}
          <div className="settings-card">
            <h3>Gemini AI Credentials</h3>
            <p className="card-desc">Required to process code diffs and write platform-tailored post drafts.</p>
            <div className="input-field-group">
              <label htmlFor="input-gemini-key">Gemini API Key</label>
              <input 
                id="input-gemini-key"
                type="password" 
                placeholder="AIzaSy..." 
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                className="settings-input"
              />
            </div>
            <button 
              onClick={() => handleSaveKeys('gemini', { apiKey: geminiKey })}
              className="action-btn primary transition-base"
              disabled={loadingProvider === 'gemini'}
            >
              {loadingProvider === 'gemini' ? 'Encrypting...' : 'Save Gemini Key'}
            </button>
          </div>

          {/* Twitter Credentials */}
          <div className="settings-card">
            <h3>Twitter/X Credentials</h3>
            <p className="card-desc">Developer API consumer and access keys to publish posts.</p>
            <div className="input-field-group">
              <label htmlFor="input-tw-ck">Consumer (API) Key</label>
              <input 
                id="input-tw-ck"
                type="text" 
                value={twitterCreds.consumerKey}
                onChange={(e) => setTwitterCreds({ ...twitterCreds, consumerKey: e.target.value })}
                className="settings-input"
              />
            </div>
            <div className="input-field-group">
              <label htmlFor="input-tw-cs">Consumer Secret</label>
              <input 
                id="input-tw-cs"
                type="password" 
                value={twitterCreds.consumerSecret}
                onChange={(e) => setTwitterCreds({ ...twitterCreds, consumerSecret: e.target.value })}
                className="settings-input"
              />
            </div>
            <div className="input-field-group">
              <label htmlFor="input-tw-at">Access Token</label>
              <input 
                id="input-tw-at"
                type="text" 
                value={twitterCreds.accessToken}
                onChange={(e) => setTwitterCreds({ ...twitterCreds, accessToken: e.target.value })}
                className="settings-input"
              />
            </div>
            <div className="input-field-group">
              <label htmlFor="input-tw-ats">Access Token Secret</label>
              <input 
                id="input-tw-ats"
                type="password" 
                value={twitterCreds.accessTokenSecret}
                onChange={(e) => setTwitterCreds({ ...twitterCreds, accessTokenSecret: e.target.value })}
                className="settings-input"
              />
            </div>
            <button 
              onClick={() => handleSaveKeys('twitter', twitterCreds)}
              className="action-btn primary transition-base"
              disabled={loadingProvider === 'twitter'}
            >
              {loadingProvider === 'twitter' ? 'Encrypting...' : 'Save Twitter Keys'}
            </button>
          </div>

          {/* dev.to Credentials */}
          <div className="settings-card">
            <h3>dev.to Credentials</h3>
            <p className="card-desc">Personal developer API key to create markdown article drafts.</p>
            <div className="input-field-group">
              <label htmlFor="input-devto-key">dev.to API Token</label>
              <input 
                id="input-devto-key"
                type="password" 
                placeholder="dev.to Token" 
                value={devtoKey}
                onChange={(e) => setDevtoKey(e.target.value)}
                className="settings-input"
              />
            </div>
            <button 
              onClick={() => handleSaveKeys('devto', { apiKey: devtoKey })}
              className="action-btn primary transition-base"
              disabled={loadingProvider === 'devto'}
            >
              {loadingProvider === 'devto' ? 'Encrypting...' : 'Save dev.to Key'}
            </button>
          </div>

          {/* LinkedIn Credentials */}
          <div className="settings-card">
            <h3>LinkedIn OAuth Credential</h3>
            <p className="card-desc">OAuth 2.0 User Access Token to post organic updates.</p>
            <div className="input-field-group">
              <label htmlFor="input-linkedin-token">Access Token</label>
              <input 
                id="input-linkedin-token"
                type="password" 
                placeholder="AQ..." 
                value={linkedinToken}
                onChange={(e) => setLinkedinToken(e.target.value)}
                className="settings-input"
              />
            </div>
            <button 
              onClick={() => handleSaveKeys('linkedin', { accessToken: linkedinToken })}
              className="action-btn primary transition-base"
              disabled={loadingProvider === 'linkedin'}
            >
              {loadingProvider === 'linkedin' ? 'Encrypting...' : 'Save LinkedIn Key'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
