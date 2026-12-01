import { Link } from 'react-router-dom';

export default function About() {
  return (
    <article className="detail">
      <h1>What is shiatsu?</h1>
      <p>
        Shiatsu is a Japanese form of bodywork. Practitioners use their fingers, thumbs and palms,
        along with stretches and gentle manipulation, to work along the body’s meridians.
      </p>
      <h2>What happens in a session</h2>
      <p>
        You stay fully clothed and usually lie on a padded mat on the floor. A first session normally
        starts with a conversation about your health and what you’d like from treatment.
      </p>
      <h2>Choosing a practitioner</h2>
      <p>
        Practitioners listed with the Society have completed recognised training. Look for the MRSS
        (Member of the Register of the Shiatsu Society) designation.
      </p>
      <p><Link to="/practitioners" className="btn">Find a practitioner</Link></p>
      <p className="note">This page’s text is placeholder copy. It can come from a Drupal page once the site is connected.</p>
    </article>
  );
}
