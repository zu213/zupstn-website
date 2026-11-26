import '../walkanywhere-app/WalkAnywhereApp.css';
import './SpotifyRouletteApp.css';
import iosConnect from '../projects/large/media/spotify-ios-connect.webp';
import iosGame from '../projects/large/media/spotify-ios-game.webp';
import iosJoin from '../projects/large/media/spotify-ios-join.webp';
import iosLeaderboard from '../projects/large/media/spotify-ios-leaderboard.webp';
import iosLobby from '../projects/large/media/spotify-ios-lobby.webp';

const CONTACT_EMAIL = 'hcazenotspu+spotifyroulette@gmail.com';
const LAST_UPDATED = '26 November 2026';

const screens = [
  { caption: 'Connect Spotify', src: iosConnect },
  { caption: 'Join a table', src: iosJoin },
  { caption: 'Lobby', src: iosLobby },
  { caption: 'Guess', src: iosGame },
  { caption: 'Leaderboard', src: iosLeaderboard },
];

function SpotifyRouletteApp() {
  return (
    <div className='wa-app sr-app'>
      <nav className='wa-nav'>
        <span className='wa-logo'>Spotify <span className='wa-logo-green'>Roulette</span></span>
        <div className='wa-nav-links'>
          <a href='#/spotify-roulette-app#features' onClick={scrollTo('features')}>Features</a>
          <a href='#/spotify-roulette-app#privacy' onClick={scrollTo('privacy')}>Privacy</a>
          <a href='#/spotify-roulette-app#contact' onClick={scrollTo('contact')}>Contact</a>
        </div>
      </nav>

      <header className='wa-hero'>
        <h1>Whose song <span className='wa-logo-green'>is it</span>?</h1>
        <p>
          A multiplayer party game. Everyone connects their Spotify, a song from someone&apos;s top tracks plays,
          and you race to guess whose it is.
        </p>
        <video className='wa-video' poster='/videos/brag-spotify-roulette.jpg' preload='none' controls playsInline>
          <source src='/videos/brag-spotify-roulette.mp4' type='video/mp4' />
        </video>
      </header>

      <section id='features' className='wa-section'>
        <h2>Screenshots</h2>
        <div className='wa-screens'>
          {screens.map(s => (
            <figure key={s.caption}>
              <img src={s.src} alt={`iOS – ${s.caption}`} />
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>

        <div className='wa-features'>
          <div className='wa-card'>
            <h4>Create or join a table</h4>
            <p>Start a table and share its numeric code, or enter a friend&apos;s code to join their game.</p>
          </div>
          <div className='wa-card'>
            <h4>Race the clock</h4>
            <p>Each round gives you 30 seconds to guess. Hints are revealed as time runs down, and faster correct guesses score more.</p>
          </div>
          <div className='wa-card'>
            <h4>Live leaderboard</h4>
            <p>Scores are shown after every round so you can see who really knows their friends&apos; music.</p>
          </div>
        </div>
      </section>

      <section id='privacy' className='wa-section wa-policy'>
        <h2>Privacy Policy</h2>
        <p className='wa-muted'>Last updated: {LAST_UPDATED}</p>

        <p>
          This policy explains what data the Spotify Roulette app for iOS and the Spotify Roulette web game (&quot;the app&quot;)
          use, why, and where it goes. The short version: we only use your top tracks and the player name you type, only
          for the length of a game, and there are no accounts, ads or analytics.
        </p>

        <h3>Spotify sign-in</h3>
        <p>
          You sign in with Spotify using OAuth. The app requests a single permission, <b>user-top-read</b>, which lets it
          read your top tracks. It cannot see your email, playlists, followers or listening history beyond your top tracks,
          and it cannot change anything in your Spotify account.
        </p>
        <p>
          The sign-in tokens Spotify issues are stored only on your device: in the iOS <b>Keychain</b> on iPhone, or in your
          browser&apos;s local storage on the web. They are never sent to our game server.
        </p>

        <h3>What is shared during a game</h3>
        <p>When you join a table, the app sends our game server:</p>
        <ul>
          <li>The <b>player name</b> you enter.</li>
          <li>Your <b>top tracks</b>: each track&apos;s Spotify ID, title, album name, album artwork link and artist names.</li>
          <li>Your guesses and the time left when you made them, to calculate scores.</li>
        </ul>
        <p>
          The server uses this only to run the game. Your player name, score and the tracks chosen during play are shown to the
          other players at your table, since that is how the game works. The server keeps this data in memory only, it is not
          written to a database, and it is discarded when you leave the table or stop responding. The server may keep short-lived
          technical logs (for example that a player connected to a table) for debugging.
        </p>

        <h3>Song previews</h3>
        <p>
          Spotify no longer provides audio previews, so the iOS app looks up a short preview clip for each song using the
          <b> iTunes Search API</b>. Only the song&apos;s title and artist are sent to Apple for this lookup, under&nbsp;
          <a href='https://www.apple.com/legal/privacy/' target='_blank' rel='noreferrer'>Apple&apos;s Privacy Policy</a>.
          Your Spotify data is handled under&nbsp;
          <a href='https://www.spotify.com/legal/privacy-policy/' target='_blank' rel='noreferrer'>Spotify&apos;s Privacy Policy</a>.
        </p>

        <h3>What we don&apos;t collect</h3>
        <ul>
          <li>No accounts, email addresses or other personal identifiers beyond the player name you choose.</li>
          <li>No location, contacts, photos or device identifiers.</li>
          <li>No analytics, tracking or advertising SDKs.</li>
          <li>Nothing is sold or shared with third parties for advertising.</li>
        </ul>

        <h3>Your control over your data</h3>
        <ul>
          <li>Log out in the app to delete your stored Spotify tokens from the device.</li>
          <li>You can revoke the app&apos;s access at any time from your <a href='https://www.spotify.com/account/apps/' target='_blank' rel='noreferrer'>Spotify account&apos;s Apps page</a>.</li>
          <li>Leaving a table removes your game data from the server. Uninstalling the iOS app removes everything it stored on your device.</li>
        </ul>

        <h3>Children</h3>
        <p>The app is not directed at children under 13 and does not knowingly collect data from them.</p>

        <h3>Changes</h3>
        <p>If this policy changes, the updated version will be posted on this page with a new &quot;last updated&quot; date.</p>
      </section>

      <section id='contact' className='wa-section'>
        <h2>Contact &amp; support</h2>
        <p>
          Questions or bug reports: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
        <p>
          <a href='https://github.com/zu213/spotify-roulette-swift' target='_blank' rel='noreferrer'>iOS source</a> ·&nbsp;
          <a href='https://github.com/zu213/spotify-roulette' target='_blank' rel='noreferrer'>Web/server source</a>
        </p>
        <p className='wa-muted'>Spotify Roulette is not affiliated with or endorsed by Spotify.</p>
      </section>

      <footer className='wa-footer'>© 2026 Zachary Upstone</footer>
    </div>
  );
}

// HashRouter owns the URL hash, so in-page anchors scroll manually
function scrollTo(id) {
  return e => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
}

export default SpotifyRouletteApp;
