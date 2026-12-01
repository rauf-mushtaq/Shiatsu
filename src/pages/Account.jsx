import { DRUPAL_BASE_URL, USE_SAMPLE_DATA } from '../api/config.js';

export default function Account() {
  return (
    <article className="detail">
      <h1>Members’ area</h1>
      <p>Sign in to manage your listing, renew your membership and log CPD.</p>
      {USE_SAMPLE_DATA ? (
        <p className="note">Sign-in will be enabled once the app is connected to the Drupal site (OAuth via the Simple OAuth module).</p>
      ) : (
        <div className="actions">
          <a className="btn" href={`${DRUPAL_BASE_URL}/user/login`}>Sign in</a>
          <a className="btn ghost" href={`${DRUPAL_BASE_URL}/user/password`}>Forgotten password</a>
        </div>
      )}
      <h2>Install the app</h2>
      <p>
        <strong>iPhone:</strong> in Safari, tap Share, then <em>Add to Home Screen</em>.<br />
        <strong>Android:</strong> in Chrome, open the menu and tap <em>Install app</em>.
      </p>
    </article>
  );
}
