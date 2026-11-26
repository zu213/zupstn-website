import { BreadcrumbLink } from '../../util/Breadcrumbs';

import guess2PNG from './media/guess2.png';
import guess2 from './media/guess2.webp';
import joinPNG from'./media/join.png';
import join from'./media/join.webp';
import iosConnectPNG from './media/spotify-ios-connect.png';
import iosConnect from './media/spotify-ios-connect.webp';
import iosGamePNG from './media/spotify-ios-game.png';
import iosGame from './media/spotify-ios-game.webp';
import iosJoinPNG from './media/spotify-ios-join.png';
import iosJoin from './media/spotify-ios-join.webp';
import iosLeaderboardPNG from './media/spotify-ios-leaderboard.png';
import iosLeaderboard from './media/spotify-ios-leaderboard.webp';
import iosLobbyPNG from './media/spotify-ios-lobby.png';
import iosLobby from './media/spotify-ios-lobby.webp';
import webConnectPNG from './media/Spotify-roulette-connec.png';
import webConnect from './media/Spotify-roulette-connec.webp';
import webGamePNG from './media/Spotify-roulette-game.png';
import webGame from './media/Spotify-roulette-game.webp';
import webJoinPNG from './media/Spotify-roulette-join.png';
import webJoin from './media/Spotify-roulette-join.webp';
import webLobbyPNG from './media/Spotify-roulette-lobby.png';
import webLobby from './media/Spotify-roulette-lobby.webp';

const versions = [
  { title: 'v1 – Original web version', images: [
    [join, joinPNG, 'Joining a game'],
    [guess2, guess2PNG, 'Playing a game'],
  ] },
  { title: 'v2 – Redesigned web version with websockets', images: [
    [webConnect, webConnectPNG, 'Connecting Spotify'],
    [webJoin, webJoinPNG, 'Joining a table'],
    [webLobby, webLobbyPNG, 'Waiting in the lobby'],
    [webGame, webGamePNG, 'Guessing whose song it is'],
  ] },
  { title: 'v3 – iOS app', className: 'fifth-width', images: [
    [iosConnect, iosConnectPNG, 'Connecting Spotify'],
    [iosJoin, iosJoinPNG, 'Joining a table'],
    [iosLobby, iosLobbyPNG, 'Waiting in the lobby'],
    [iosGame, iosGamePNG, 'Guessing whose song it is'],
    [iosLeaderboard, iosLeaderboardPNG, 'Round leaderboard'],
  ] },
];


function SpotifyRoulette(props) {
  return (
    <div className='project-page'>
      <header className='page-header'>Spotify Roulette</header>
      <div>
        <a href="https://github.com/zu213/spotify-roulette" className="small-link" target="_blank" rel="noreferrer">Web/Server Repository</a>&nbsp;|&nbsp;
        <a href="https://github.com/zu213/spotify-roulette-swift" className="small-link" target="_blank" rel="noreferrer">iOS Repository</a>&nbsp;|&nbsp;
        <BreadcrumbLink to='/spotify-roulette-demo' className="small-link">Demo</BreadcrumbLink>&nbsp;|&nbsp;
        <a href="https://zachupstone.com/#/spotify-roulette-app" className="small-link">Spotify Roulette Website</a>
        <br/>
      </div>
      <div>
        <div className='project-text-wide left-align'>
          A <b>multiplayer party game</b> built on the <a href="https://developer.spotify.com/documentation/web-api" className="small-link">Spotify API</a>:
          everyone connects their Spotify, a song from someone’s top tracks is picked, and you race to guess whose it is.
          It started as a React web app and has since been redesigned and joined by a native <b>iOS app</b>, both playing against the same game server.

          <br /><br />

          <b>How it works:</b>
          <ul>
            <li>One player creates a table and shares its numeric code; everyone else joins from their own device.</li>
            <li>When the host starts, the server picks a random player and sends one of their top tracks to the whole table.</li>
            <li>Song details are <b>gradually revealed</b> as hints while a 30 second timer counts down.</li>
            <li>Correct guesses score the time left on the clock, so faster guesses score more.</li>
            <li>After each round the answer and a live leaderboard are shown before the next song.</li>
          </ul>

          <b>Server (Node.js / Express):</b>
          <ul>
            <li>Holds active tables and players in memory, picks songs and tallies scores.</li>
            <li><b>WebSockets</b> with a JSON message protocol keep every client in sync; idle players are cleaned up via a ping heartbeat.</li>
          </ul>

          <b>Web client (React):</b>
          <ul>
            <li>Spotify OAuth with <b>PKCE</b>, no client secret in the browser.</li>
            <li>Fetches the player’s top tracks and drives the join, lobby, guess and leaderboard screens.</li>
          </ul>

          <b>iOS client (SwiftUI):</b>
          <ul>
            <li>PKCE sign-in through <code>ASWebAuthenticationSession</code>, with tokens refreshed automatically and stored in the <b>Keychain</b>.</li>
            <li>Spotify dropped audio previews, so preview clips are looked up on the <b>iTunes Search API</b> and played with <code>AVPlayer</code>.</li>
            <li>Built with Swift Concurrency (actors, async/await), Observation and a typed <code>Codable</code> WebSocket protocol.</li>
          </ul>
        </div>
        {versions.map(({ title, className = '', images }) => (
          <div key={title}>
            <h4>{title}</h4>
            {images.map(([webp, png, caption]) => (
              <div key={webp} className={`tight-project-inline-structure ${className}`}>
                <figure onClick={() => props.displayMask(webp)}>
                  <picture>
                    <source srcSet={webp} type="image/webp" />
                    <img src={png} alt={caption} />
                  </picture>
                  <figcaption>Figure: {caption}</figcaption>
                </figure>
              </div>
            ))}
          </div>
        ))}
        <div className='project-video'>
          <h4>Video Demo</h4>
          <video poster="/videos/brag-spotify-roulette.jpg" preload="none" controls playsInline>
            <source src="/videos/brag-spotify-roulette.mp4" type="video/mp4" />
          </video>
          <p className='video-tagline'>(yes this video is AI generated)</p>
        </div>
      </div>
    </div>
  );
}

export default SpotifyRoulette;