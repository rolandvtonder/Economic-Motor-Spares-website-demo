/**
 * The chequered track running toward a red horizon: the brand's own "film"
 * behind the hero, in CSS only (see .scene in index.css). Swap it for a
 * <video> of the shop later without touching anything that sits on top.
 */
export function Scene({streaks = true}: {streaks?: boolean}) {
  return (
    <div className="scene" aria-hidden>
      <div className="scene-flag" />
      <div className="scene-floor">
        <div className="scene-plane">
          <div className="scene-tiles" />
        </div>
      </div>
      <div className="scene-horizon" />
      {streaks &&
        [
          {top: '61%', delay: '0s'},
          {top: '68%', delay: '1.1s'},
          {top: '79%', delay: '0.5s'},
          {top: '88%', delay: '1.7s'},
        ].map((s) => <div key={s.top} className="scene-streak" style={{top: s.top, animationDelay: s.delay}} />)}
    </div>
  );
}
