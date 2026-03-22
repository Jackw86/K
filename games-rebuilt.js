// games-rebuilt.js — Premium rebuilt games for Footy Brain
// Penalty Shootout + Free Kick Master — full visual overhaul
// Replaces penalty3d.js and the freekick section of games.js

'use strict';

// ══════════════════════════════════════════════════════════════
//  SHARED GAME UTILITIES
// ══════════════════════════════════════════════════════════════

function _injectGameFonts() {
  if (document.getElementById('game-fonts')) return;
  var l = document.createElement('link');
  l.id = 'game-fonts'; l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@700;800;900&family=DM+Sans:wght@400;700;900&display=swap';
  document.head.appendChild(l);
}

function _injectGameCSS() {
  if (document.getElementById('game-css')) return;
  var s = document.createElement('style');
  s.id = 'game-css';
  s.textContent = `
    .game-wrap { font-family:'DM Sans',sans-serif; max-width:420px; margin:0 auto; user-select:none; -webkit-user-select:none; }

    /* HUD */
    .g-hud { display:flex; align-items:center; justify-content:space-between; padding:10px 16px; background:rgba(0,0,0,.6); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px); border-bottom:1px solid rgba(255,255,255,.06); }
    .g-hud-stat { text-align:center; }
    .g-hud-val { font-family:'Bebas Neue',sans-serif; font-size:2rem; line-height:1; color:#b8ff57; }
    .g-hud-val.sky { color:#5edfff; }
    .g-hud-lbl { font-size:.58rem; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:rgba(255,255,255,.3); margin-top:2px; }
    .g-hud-msg { font-size:.78rem; font-weight:700; color:rgba(255,255,255,.6); text-align:right; max-width:110px; line-height:1.3; }

    /* Kick indicators */
    .kick-dots { display:flex; gap:6px; }
    .kick-dot { width:10px; height:10px; border-radius:50%; background:rgba(255,255,255,.15); border:1px solid rgba(255,255,255,.2); transition:all .3s; }
    .kick-dot.goal { background:#b8ff57; border-color:#b8ff57; box-shadow:0 0 6px rgba(184,255,87,.6); }
    .kick-dot.miss { background:#ff5e8a; border-color:#ff5e8a; box-shadow:0 0 6px rgba(255,94,138,.5); }
    .kick-dot.post { background:#ffb627; border-color:#ffb627; }

    /* Scene container */
    .g-scene { position:relative; width:100%; overflow:hidden; touch-action:none; }

    /* Controls row */
    .g-controls { background:linear-gradient(180deg,rgba(0,0,0,.7),rgba(0,0,0,.85)); padding:12px 14px; border-top:1px solid rgba(255,255,255,.06); }

    /* Power bar */
    .power-track { height:10px; border-radius:99px; background:rgba(255,255,255,.08); overflow:hidden; position:relative; margin-bottom:10px; border:1px solid rgba(255,255,255,.08); }
    .power-fill { height:100%; border-radius:99px; transition:width .03s; background:linear-gradient(90deg,#b8ff57 0%,#ffb627 60%,#ff5e8a 100%); box-shadow:0 0 8px rgba(184,255,87,.4); }

    /* Shoot button */
    .shoot-btn {
      width:100%; padding:14px; border:none; border-radius:14px;
      font-family:'Bebas Neue',sans-serif; font-size:1.4rem; letter-spacing:.08em;
      cursor:pointer; transition:all .15s; touch-action:manipulation;
      background:linear-gradient(135deg,#b8ff57,#5edfff); color:#000;
      box-shadow:0 4px 20px rgba(184,255,87,.3);
    }
    .shoot-btn:active { transform:scale(.97); box-shadow:0 2px 10px rgba(184,255,87,.2); }
    .shoot-btn.charging { background:linear-gradient(135deg,#ffb627,#ff5e8a); box-shadow:0 4px 20px rgba(255,182,39,.4); }
    .shoot-btn:disabled { opacity:.4; cursor:not-allowed; transform:none; }

    /* Feedback card */
    .g-feedback {
      margin:10px 0 0; border-radius:12px; padding:12px 14px;
      animation:fbSlide .3s ease;
    }
    .g-feedback.goal-fb { background:rgba(184,255,87,.08); border:1px solid rgba(184,255,87,.2); }
    .g-feedback.miss-fb { background:rgba(255,94,138,.08); border:1px solid rgba(255,94,138,.15); }
    .g-feedback.post-fb { background:rgba(255,182,39,.08); border:1px solid rgba(255,182,39,.15); }
    .fb-title { font-weight:900; font-size:.95rem; margin-bottom:4px; }
    .fb-desc { font-size:.78rem; color:rgba(255,255,255,.5); line-height:1.5; }

    .next-btn {
      width:100%; padding:10px; margin-top:8px; border:1px solid rgba(255,255,255,.14);
      border-radius:10px; background:rgba(255,255,255,.06); color:rgba(255,255,255,.6);
      font-family:'DM Sans',sans-serif; font-weight:700; font-size:.85rem; cursor:pointer;
      transition:all .15s;
    }
    .next-btn:hover { background:rgba(255,255,255,.1); color:#fff; }

    /* Result screen */
    .g-result {
      padding:28px 20px 20px; text-align:center;
      background:linear-gradient(180deg,rgba(0,0,0,.0),rgba(0,0,0,.95));
    }
    .result-grade { font-family:'Bebas Neue',sans-serif; font-size:2.8rem; line-height:1; margin-bottom:4px; }
    .result-score { font-family:'Bebas Neue',sans-serif; font-size:1.8rem; color:rgba(255,255,255,.35); margin-bottom:20px; }
    .result-prize { background:rgba(184,255,87,.08); border:1px solid rgba(184,255,87,.2); border-radius:12px; padding:10px 14px; margin-bottom:14px; font-size:.82rem; }
    .replay-btn {
      width:100%; padding:14px; border:none; border-radius:14px;
      background:linear-gradient(135deg,#b8ff57,#5edfff); color:#000;
      font-family:'Bebas Neue',sans-serif; font-size:1.3rem; letter-spacing:.06em;
      cursor:pointer; margin-bottom:8px; transition:all .15s;
    }
    .back-btn {
      width:100%; padding:10px; border:1px solid rgba(255,255,255,.1); border-radius:11px;
      background:transparent; color:rgba(255,255,255,.35);
      font-family:'DM Sans',sans-serif; font-size:.82rem; font-weight:600; cursor:pointer;
    }

    /* Curl buttons */
    .curl-btn {
      flex:1; padding:8px; border-radius:10px; border:1.5px solid rgba(255,255,255,.14);
      background:rgba(255,255,255,.05); color:rgba(255,255,255,.55);
      font-family:'DM Sans',sans-serif; font-weight:800; font-size:.82rem; cursor:pointer;
      transition:all .15s; letter-spacing:.04em;
    }
    .curl-btn.active { border-color:#5edfff; color:#5edfff; background:rgba(94,223,255,.12); }

    /* Wind indicator */
    .wind-bar { display:flex; align-items:center; gap:8px; margin-bottom:10px; }
    .wind-label { font-size:.65rem; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:rgba(255,255,255,.3); }
    .wind-val { font-size:.82rem; font-weight:700; color:#5edfff; }
    .wind-arrow { font-size:1rem; }

    @keyframes fbSlide { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
    @keyframes goalFlash { 0%,100%{opacity:0} 15%,85%{opacity:1} }
    @keyframes ballSpin { to { transform:rotate(360deg); } }
    @keyframes keeperSway { 0%,100%{transform:translateX(0)} 50%{transform:translateX(var(--sway,20px))} }
    @keyframes saveDive { to { transform:translateX(var(--dive-x,60px)) translateY(var(--dive-y,20px)) rotate(var(--dive-r,30deg)); } }
    @keyframes ballFly { to { left:var(--bx,50%); top:var(--by,30%); transform:scale(var(--bs,.4)); opacity:var(--bo,1); } }
    @keyframes netBulge { 0%{filter:none} 50%{filter:brightness(1.4)} 100%{filter:none} }
    @keyframes crowdRoar { 0%{letter-spacing:.04em} 50%{letter-spacing:.12em} 100%{letter-spacing:.04em} }
    @keyframes pulsing { 0%,100%{opacity:.5;transform:scale(1)} 50%{opacity:1;transform:scale(1.05)} }
  `;
  document.head.appendChild(s);
}

function _gameResult(container, gameName, score, maxScore) {
  var pct   = maxScore ? Math.round(score / maxScore * 100) : 0;
  var grade = pct === 100 ? 'LEGENDARY' : pct >= 80 ? 'TOP BINS' : pct >= 60 ? 'SOLID' : pct >= 40 ? 'KEEP GOING' : 'KEEP PRACTISING';
  var col   = pct >= 80 ? '#b8ff57' : pct >= 60 ? '#ffb627' : '#ff5e8a';
  var emoji = pct === 100 ? '🏆' : pct >= 80 ? '⭐' : pct >= 60 ? '👍' : '💪';
  var qualified = score >= (typeof GAME_TARGET !== 'undefined' ? GAME_TARGET : 3);

  if (typeof handleGameResult === 'function') handleGameResult(gameName, score);

  container.innerHTML =
    '<div class="g-result" style="min-height:320px;display:flex;flex-direction:column;align-items:center;justify-content:center;">' +
      '<div style="font-size:3.5rem;margin-bottom:8px;">' + emoji + '</div>' +
      '<div class="result-grade" style="color:' + col + ';">' + grade + '</div>' +
      '<div class="result-score">' + score + ' / ' + maxScore + '</div>' +
      (qualified
        ? '<div class="result-prize">🎁 You qualify for a prize pack! Open it from your collection.</div>'
        : '<div style="font-size:.78rem;color:rgba(255,255,255,.3);margin-bottom:14px;">Score ' + (typeof GAME_TARGET !== 'undefined' ? GAME_TARGET : 3) + '+ to win a prize pack</div>') +
      '<button class="replay-btn" onclick="showGame(\'' + gameName + '\')">Play Again 🔁</button>' +
      '<button class="back-btn" onclick="goHome()">← Back to Path</button>' +
    '</div>';
}

// ══════════════════════════════════════════════════════════════
//  GAME 1 — PENALTY SHOOTOUT (rebuilt)
//  CSS/SVG scene — goalkeeper, goal, ball, crowd atmosphere
// ══════════════════════════════════════════════════════════════

function buildPenaltyGame(container) {
  _injectGameFonts();
  _injectGameCSS();

  var KICKS      = 5;
  var SAVE_PROB  = 0.42;
  var score      = 0;
  var kick       = 0;
  var phase      = 'aim'; // aim | shoot | result | done
  var aimX       = 50;   // percentage 10-90
  var aimY       = 45;   // percentage 15-75
  var keeperDir  = 0;    // -1 left, 0 centre, 1 right
  var keeperSway = true;
  var swayInterval = null;
  var results    = [];   // 'goal'|'miss'|'save'|'post'

  container.innerHTML =
    '<div class="game-wrap" id="pen-wrap">' +
      // HUD
      '<div class="g-hud">' +
        '<div class="g-hud-stat">' +
          '<div class="g-hud-val" id="pen-score">0</div>' +
          '<div class="g-hud-lbl">Goals</div>' +
        '</div>' +
        '<div class="kick-dots" id="pen-dots"></div>' +
        '<div class="g-hud-stat">' +
          '<div class="g-hud-val sky" id="pen-kick">1/' + KICKS + '</div>' +
          '<div class="g-hud-lbl">Kick</div>' +
        '</div>' +
      '</div>' +

      // Scene
      '<div class="g-scene" id="pen-scene" style="aspect-ratio:4/3;background:linear-gradient(180deg,#0a1a0a 0%,#1a2d1a 100%);cursor:crosshair;">' +

        // Sky/crowd atmosphere behind goal
        '<div style="position:absolute;inset:0;background:linear-gradient(180deg,#0d1f0d 0%,#1a2d1a 45%,#2d4a1a 100%);"></div>' +

        // Stadium lights effect
        '<div style="position:absolute;top:0;left:10%;width:15%;height:40%;background:radial-gradient(ellipse,rgba(255,255,240,.04),transparent 70%);pointer-events:none;"></div>' +
        '<div style="position:absolute;top:0;right:10%;width:15%;height:40%;background:radial-gradient(ellipse,rgba(255,255,240,.04),transparent 70%);pointer-events:none;"></div>' +

        // Pitch markings
        '<div style="position:absolute;bottom:0;left:0;right:0;height:55%;background:linear-gradient(180deg,#1a2d0a,#2d4a14);border-top:2px solid rgba(255,255,255,.3);"></div>' +

        // 6 yard box lines
        '<div style="position:absolute;bottom:0;left:28%;right:28%;height:18%;border:2px solid rgba(255,255,255,.25);border-bottom:none;background:rgba(0,100,0,.1);"></div>' +

        // Penalty spot
        '<div style="position:absolute;bottom:22%;left:50%;transform:translateX(-50%);width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.6);"></div>' +

        // Penalty arc
        '<div id="pen-arc" style="position:absolute;bottom:17%;left:50%;transform:translateX(-50%);width:44%;height:22%;border:2px solid rgba(255,255,255,.2);border-bottom:none;border-radius:50% 50% 0 0;"></div>' +

        // Goal structure (SVG)
        '<div style="position:absolute;top:4%;left:12%;right:12%;height:46%;">' +
          '<svg id="pen-goal-svg" width="100%" height="100%" viewBox="0 0 320 180" preserveAspectRatio="none">' +
            // Net background
            '<rect x="4" y="4" width="312" height="170" fill="rgba(0,0,0,.55)" rx="2"/>' +
            // Net grid lines
            '<defs><pattern id="net" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0L0 0 0 16" fill="none" stroke="rgba(255,255,255,.12)" stroke-width=".8"/></pattern></defs>' +
            '<rect x="4" y="4" width="312" height="170" fill="url(#net)"/>' +
            // Back net shading
            '<rect x="4" y="4" width="312" height="170" fill="linear-gradient(180deg,rgba(0,0,0,.0),rgba(0,0,0,.4))"/>' +
            // Posts (white, thick)
            '<rect x="0" y="0" width="8" height="176" fill="white" rx="3"/>' +
            '<rect x="312" y="0" width="8" height="176" fill="white" rx="3"/>' +
            // Crossbar
            '<rect x="0" y="0" width="320" height="8" fill="white" rx="3"/>' +
            // Post shadows
            '<rect x="0" y="0" width="8" height="176" fill="rgba(0,0,0,.2)" rx="3" transform="translate(2,2)"/>' +
            '<rect x="312" y="0" width="8" height="176" fill="rgba(0,0,0,.2)" rx="3" transform="translate(2,2)"/>' +
          '</svg>' +

          // Goal flash overlay
          '<div id="pen-goal-flash" style="position:absolute;inset:0;background:rgba(184,255,87,.15);opacity:0;pointer-events:none;border-radius:2px;transition:opacity .1s;"></div>' +

          // AIM TARGET inside goal
          '<div id="pen-target" style="position:absolute;width:22px;height:22px;border-radius:50%;border:2.5px solid rgba(184,255,87,.9);background:rgba(184,255,87,.15);left:50%;top:45%;transform:translate(-50%,-50%);pointer-events:none;transition:none;box-shadow:0 0 12px rgba(184,255,87,.5);">' +
            '<div style="position:absolute;inset:4px;border-radius:50%;background:rgba(184,255,87,.4);"></div>' +
          '</div>' +

        '</div>' +

        // Goalkeeper
        '<div id="pen-keeper" style="position:absolute;top:8%;left:50%;transform:translateX(-50%);width:11%;z-index:10;">' +
          // Body
          '<div style="position:relative;width:100%;padding-bottom:200%;">' +
            // Jersey
            '<div id="pen-keeper-body" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;">' +
              '<div style="width:80%;height:35%;margin-top:20%;background:linear-gradient(135deg,#f97316,#ea580c);border-radius:4px 4px 0 0;position:relative;">' +
                '<div style="position:absolute;inset:0;background:repeating-linear-gradient(45deg,transparent,transparent 4px,rgba(255,255,255,.08) 4px,rgba(255,255,255,.08) 5px);border-radius:4px 4px 0 0;"></div>' +
              '</div>' +
              '<div style="width:85%;height:25%;background:linear-gradient(135deg,#1e3a1e,#2d5a2d);"></div>' +
              '<div style="width:42%;height:30%;background:#1a1a2e;border-radius:0 0 3px 3px;"></div>' +
            '</div>' +
            // Head
            '<div id="pen-keeper-head" style="position:absolute;top:2%;left:50%;transform:translateX(-50%);width:65%;padding-bottom:65%;border-radius:50%;background:radial-gradient(circle at 40% 35%,#c8905a,#a06030);box-shadow:inset -3px -3px 8px rgba(0,0,0,.3);">' +
              // Eyes
              '<div style="position:absolute;top:35%;left:22%;width:18%;padding-bottom:18%;border-radius:50%;background:#1a1a1a;"></div>' +
              '<div style="position:absolute;top:35%;right:22%;width:18%;padding-bottom:18%;border-radius:50%;background:#1a1a1a;"></div>' +
            '</div>' +
            // Gloves
            '<div id="pen-glove-l" style="position:absolute;top:28%;left:-15%;width:22%;height:18%;background:#f97316;border-radius:3px;transform-origin:right center;"></div>' +
            '<div id="pen-glove-r" style="position:absolute;top:28%;right:-15%;width:22%;height:18%;background:#f97316;border-radius:3px;transform-origin:left center;"></div>' +
          '</div>' +
        '</div>' +

        // Ball at penalty spot
        '<div id="pen-ball" style="position:absolute;bottom:21%;left:50%;transform:translateX(-50%);width:5%;z-index:20;transition:none;">' +
          '<svg viewBox="0 0 40 40" width="100%" height="100%">' +
            '<defs>' +
              '<radialGradient id="bgrad" cx="35%" cy="30%"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#cccccc"/></radialGradient>' +
            '</defs>' +
            '<circle cx="20" cy="20" r="19" fill="url(#bgrad)" stroke="rgba(0,0,0,.2)" stroke-width="1"/>' +
            '<path d="M20 4 L24 12 L32 12 L26 18 L28 26 L20 22 L12 26 L14 18 L8 12 L16 12 Z" fill="rgba(0,0,0,.75)" opacity=".6"/>' +
            '<circle cx="20" cy="20" r="19" fill="none" stroke="rgba(0,0,0,.15)" stroke-width="1"/>' +
          '</svg>' +
        '</div>' +

        // ONSIDE message
        '<div id="pen-aim-hint" style="position:absolute;bottom:28%;left:50%;transform:translateX(-50%);font-size:.7rem;font-weight:700;color:rgba(255,255,255,.4);letter-spacing:.08em;text-align:center;white-space:nowrap;">TAP GOAL TO AIM · HOLD TO POWER UP</div>' +

      '</div>' +

      // Controls
      '<div class="g-controls">' +
        '<div class="power-track">' +
          '<div class="power-fill" id="pen-power" style="width:0%;"></div>' +
        '</div>' +
        '<button class="shoot-btn" id="pen-shoot-btn"' +
          ' onmousedown="penCharge(event)" ontouchstart="penCharge(event)"' +
          ' onmouseup="penRelease(event)" ontouchend="penRelease(event)"' +
          ' onmouseleave="penRelease(event)">⚡ HOLD TO SHOOT</button>' +
        '<div id="pen-feedback"></div>' +
      '</div>' +
    '</div>';

  // ── Build kick dots ───────────────────────────────────────
  function renderDots() {
    var dotsEl = document.getElementById('pen-dots');
    if (!dotsEl) return;
    var html = '';
    for (var i = 0; i < KICKS; i++) {
      var cls = 'kick-dot';
      if (results[i] === 'goal') cls += ' goal';
      else if (results[i] === 'save' || results[i] === 'miss') cls += ' miss';
      else if (results[i] === 'post') cls += ' post';
      html += '<div class="' + cls + '"></div>';
    }
    dotsEl.innerHTML = html;
  }
  renderDots();

  // ── Scene interaction — tap to aim ───────────────────────
  var scene = document.getElementById('pen-scene');
  scene.addEventListener('mousemove', onAim);
  scene.addEventListener('touchmove', function(e) { e.preventDefault(); onAim(e.touches[0]); }, {passive:false});

  function onAim(e) {
    if (phase !== 'aim') return;
    var rect = scene.getBoundingClientRect();
    var x = (e.clientX - rect.left) / rect.width * 100;
    var y = (e.clientY - rect.top)  / rect.height * 100;
    // Clamp to goal area
    aimX = Math.max(14, Math.min(86, x));
    aimY = Math.max(5,  Math.min(42, y));
    updateTarget();
  }

  function updateTarget() {
    var t = document.getElementById('pen-target');
    if (!t) return;
    // Convert aimX/Y (scene %) to goal-relative %
    // Goal occupies left:12% to right:12% horizontally, top:4% to ~50% vertically
    var goalLeft = 12, goalRight = 88, goalTop = 4, goalBot = 50;
    var relX = ((aimX - goalLeft) / (goalRight - goalLeft)) * 100;
    var relY = ((aimY - goalTop)  / (goalBot   - goalTop))  * 100;
    relX = Math.max(3, Math.min(95, relX));
    relY = Math.max(3, Math.min(93, relY));
    t.style.left = relX + '%';
    t.style.top  = relY + '%';
  }

  // ── Keeper sway ──────────────────────────────────────────
  var keeperEl = document.getElementById('pen-keeper');
  var swayLeft = 50; // percentage left position
  var swayDir  = 1;
  var swayAnim = null;

  function swayKeeper() {
    if (!keeperEl || phase !== 'aim') return;
    swayLeft += swayDir * 0.4;
    if (swayLeft > 60) swayDir = -1;
    if (swayLeft < 40) swayDir = 1;
    keeperEl.style.left = swayLeft + '%';
    swayAnim = requestAnimationFrame(swayKeeper);
  }
  swayAnim = requestAnimationFrame(swayKeeper);

  // ── Charge and shoot ─────────────────────────────────────
  var power = 0;
  var chargeInterval = null;
  var isCharging = false;

  window.penCharge = function(e) {
    if (phase !== 'aim') return;
    e.preventDefault();
    isCharging = true;
    power = 0;
    var btn = document.getElementById('pen-shoot-btn');
    if (btn) btn.classList.add('charging');
    chargeInterval = setInterval(function() {
      power = Math.min(power + 2.5, 100);
      var bar = document.getElementById('pen-power');
      if (bar) bar.style.width = power + '%';
    }, 35);
  };

  window.penRelease = function(e) {
    if (!isCharging || phase !== 'aim') return;
    isCharging = false;
    clearInterval(chargeInterval);
    var btn = document.getElementById('pen-shoot-btn');
    if (btn) { btn.classList.remove('charging'); btn.disabled = true; btn.textContent = '...'; }
    cancelAnimationFrame(swayAnim);
    shootPenalty();
  };

  function shootPenalty() {
    phase = 'shoot';
    var hint = document.getElementById('pen-aim-hint');
    if (hint) hint.style.display = 'none';

    // Keeper decision (before ball is struck, like real life)
    var keeperGuessX = keeperEl ? parseFloat(keeperEl.style.left || 50) : 50;
    var directionBias = aimX > 50 ? 1 : -1; // where player aimed
    // Keeper dives based on player's body language (sometimes right, sometimes wrong)
    var keeperRight = Math.random() < 0.55; // keeper guesses correctly 55% of time
    var keeperTargetX = keeperRight
      ? (aimX > 50 ? 75 : 25)
      : (aimX > 50 ? 25 : 75);

    // Power affects accuracy — very low or very high power = wider spread
    var powerFactor = power / 100;
    var accuracyNoise = (1 - Math.abs(powerFactor - 0.65)) * 8;
    var finalX = aimX + (Math.random() - 0.5) * accuracyNoise;
    var finalY = aimY + (Math.random() - 0.5) * accuracyNoise * 0.5;

    // Check outcomes
    var isGoal    = finalX > 14 && finalX < 86 && finalY > 5 && finalY < 48;
    var isPost    = !isGoal && (Math.abs(finalX - 14) < 3 || Math.abs(finalX - 86) < 3) && finalY > 5 && finalY < 48;
    var isCrossbar= !isGoal && Math.abs(finalY - 5) < 2 && finalX > 14 && finalX < 86;

    // Keeper save — if they dove right way and ball is reachable
    var keeperSave = false;
    if (isGoal) {
      var keeperCovering = (keeperRight && ((aimX > 50 && keeperTargetX > 60) || (aimX < 50 && keeperTargetX < 40)));
      var edgeShot = Math.abs(aimX - 50) > 25 || finalY < 20;
      keeperSave = keeperCovering && !edgeShot && Math.random() < SAVE_PROB;
    }

    // Animate ball flying
    animateBall(finalX, finalY, function() {
      // Animate keeper dive
      animateKeeper(keeperTargetX);

      setTimeout(function() {
        var result, fbClass, fbTitle, fbDesc;

        if (isPost || isCrossbar) {
          result = 'post'; fbClass = 'post-fb';
          fbTitle = isCrossbar ? '🔔 Off the Crossbar!' : '🔔 Hit the Post!';
          fbDesc = 'Agonisingly close. A fraction ' + (isCrossbar ? 'lower' : (finalX > 50 ? 'left' : 'right')) + ' and it\'s in.';
        } else if (!isGoal) {
          result = 'miss'; fbClass = 'miss-fb';
          fbTitle = '😤 Off Target';
          fbDesc = powerFactor < 0.4 ? 'Too little power — the goalkeeper had time to react.' : 'Aim for the corners. The keeper can\'t cover everything.';
        } else if (keeperSave) {
          result = 'save'; fbClass = 'miss-fb';
          fbTitle = '🧤 Great Save!';
          fbDesc = 'The goalkeeper guessed right. Aim for the opposite corner next time.';
          animateKeeperSave(keeperTargetX);
        } else {
          result = 'goal'; score++;
          fbClass = 'goal-fb'; fbTitle = '⚽ GOAL!';
          var power_desc = powerFactor > 0.75 ? 'Top power, great placement!' : powerFactor > 0.5 ? 'Good technique.' : 'Lucky with the power — aim higher next time.';
          fbDesc = power_desc;
          document.getElementById('pen-score').textContent = score;
          // Goal flash
          var flash = document.getElementById('pen-goal-flash');
          if (flash) { flash.style.opacity = '1'; setTimeout(function(){ flash.style.opacity = '0'; }, 400); }
          if (typeof playGoal === 'function') playGoal();
          if (typeof confetti !== 'undefined') confetti({particleCount:80, spread:60, origin:{y:.45}});
        }

        results.push(result);
        renderDots();
        kick++;

        var fb = document.getElementById('pen-feedback');
        if (fb) {
          fb.innerHTML =
            '<div class="g-feedback ' + fbClass + '">' +
              '<div class="fb-title" style="color:' + (result==='goal'?'#b8ff57':result==='post'?'#ffb627':'#ff5e8a') + ';">' + fbTitle + '</div>' +
              '<div class="fb-desc">' + fbDesc + '</div>' +
            '</div>' +
            '<button class="next-btn" onclick="penNext()">' + (kick >= KICKS ? 'See Results →' : 'Next Kick →') + '</button>';
        }

        phase = 'result';
      }, 600);
    });
  }

  function animateBall(toX, toY, onDone) {
    var ball = document.getElementById('pen-ball');
    if (!ball) { onDone(); return; }

    // Ball starts at spot (bottom:21%, left:50%)
    // Moves to toX, toY of scene
    ball.style.transition = 'all .45s cubic-bezier(.2,.8,.3,1)';
    ball.style.bottom = (100 - toY) + '%';
    ball.style.left   = toX + '%';
    ball.style.width  = '3.5%';
    ball.style.opacity = toY < 8 || toX < 10 || toX > 90 ? '0.3' : '1';

    setTimeout(onDone, 460);
  }

  function animateKeeper(targetX) {
    if (!keeperEl) return;
    keeperEl.style.transition = 'left .2s cubic-bezier(.34,1.2,.64,1)';
    keeperEl.style.left = targetX + '%';
  }

  function animateKeeperSave(targetX) {
    if (!keeperEl) return;
    var diveRight = targetX > 50;
    keeperEl.style.transition = 'all .3s cubic-bezier(.34,1.56,.64,1)';
    keeperEl.style.left  = targetX + '%';
    keeperEl.style.top   = '20%';
    keeperEl.style.transform = 'translateX(-50%) rotate(' + (diveRight ? 25 : -25) + 'deg)';
  }

  window.penNext = function() {
    var fb = document.getElementById('pen-feedback');
    if (fb) fb.innerHTML = '';

    if (kick >= KICKS) {
      _gameResult(container, 'penalty', score, KICKS);
      return;
    }

    // Reset for next kick
    phase = 'aim';
    aimX = 50; aimY = 35;

    var ball = document.getElementById('pen-ball');
    if (ball) {
      ball.style.transition = 'none';
      ball.style.bottom = '21%';
      ball.style.left   = '50%';
      ball.style.width  = '5%';
      ball.style.opacity = '1';
    }

    if (keeperEl) {
      keeperEl.style.transition = 'none';
      keeperEl.style.left  = '50%';
      keeperEl.style.top   = '8%';
      keeperEl.style.transform = 'translateX(-50%)';
      swayLeft = 50; swayDir = 1;
      swayAnim = requestAnimationFrame(swayKeeper);
    }

    var btn = document.getElementById('pen-shoot-btn');
    if (btn) { btn.disabled = false; btn.classList.remove('charging'); btn.textContent = '⚡ HOLD TO SHOOT'; }

    var bar = document.getElementById('pen-power');
    if (bar) bar.style.width = '0%';

    var hint = document.getElementById('pen-aim-hint');
    if (hint) hint.style.display = 'block';

    document.getElementById('pen-kick').textContent = (kick + 1) + '/' + KICKS;

    updateTarget();
  };

  // Cleanup
  window._activeGameCleanup = function() {
    cancelAnimationFrame(swayAnim);
    clearInterval(chargeInterval);
    scene.removeEventListener('mousemove', onAim);
  };
}

// ══════════════════════════════════════════════════════════════
//  GAME 2 — FREE KICK MASTER (rebuilt)
//  CSS/SVG scene — wall, keeper, curl, power, wind
// ══════════════════════════════════════════════════════════════

function buildFreeKickGame(container) {
  _injectGameFonts();
  _injectGameCSS();

  var KICKS     = 5;
  var score     = 0;
  var kick      = 0;
  var phase     = 'aim'; // aim | charge | fly | result | done
  var power     = 0;
  var curl      = 0;     // -1 left, 0 none, 1 right
  var wind      = 0;
  var results   = [];
  var chargeInt = null;
  var isCharging = false;
  var animId    = null;

  // Canvas state
  var W = 0, H = 0;
  var cvs, ctx;
  var bx, by, bvx, bvy, bcurl;
  var trajectory = [];
  var keeperX;   // canvas pixels

  container.innerHTML =
    '<div class="game-wrap" id="fk-wrap">' +
      // HUD
      '<div class="g-hud">' +
        '<div class="g-hud-stat">' +
          '<div class="g-hud-val" id="fk-score">0</div>' +
          '<div class="g-hud-lbl">Goals</div>' +
        '</div>' +
        '<div class="kick-dots" id="fk-dots"></div>' +
        '<div class="g-hud-stat">' +
          '<div class="g-hud-val sky" id="fk-kick">1/' + KICKS + '</div>' +
          '<div class="g-hud-lbl">Kick</div>' +
        '</div>' +
      '</div>' +

      // Canvas scene
      '<div style="position:relative;width:100%;background:#0a1a0a;">' +
        '<canvas id="fk-canvas" style="width:100%;display:block;touch-action:none;cursor:crosshair;"></canvas>' +
        '<div id="fk-aim-hint" style="position:absolute;bottom:8px;left:0;right:0;text-align:center;font-size:.65rem;font-weight:700;color:rgba(255,255,255,.3);letter-spacing:.08em;pointer-events:none;">DRAG TO AIM</div>' +
      '</div>' +

      // Controls
      '<div class="g-controls">' +
        // Wind
        '<div class="wind-bar">' +
          '<div class="wind-label">Wind</div>' +
          '<div id="fk-wind-arrow" class="wind-arrow">—</div>' +
          '<div id="fk-wind-val" class="wind-val">No wind</div>' +
        '</div>' +
        // Curl buttons
        '<div style="display:flex;gap:8px;margin-bottom:10px;">' +
          '<button class="curl-btn" id="fk-curl-l" onclick="fkSetCurl(-1)">↩ Curl Left</button>' +
          '<button class="curl-btn" id="fk-curl-n" onclick="fkSetCurl(0)" style="flex:.5;border-color:rgba(255,255,255,.2);color:rgba(255,255,255,.4);">Straight</button>' +
          '<button class="curl-btn" id="fk-curl-r" onclick="fkSetCurl(1)">Curl Right ↪</button>' +
        '</div>' +
        // Power bar
        '<div class="power-track">' +
          '<div class="power-fill" id="fk-power-fill" style="width:0%;"></div>' +
        '</div>' +
        // Shoot button
        '<button class="shoot-btn" id="fk-btn"' +
          ' onmousedown="fkCharge(event)" ontouchstart="fkCharge(event)"' +
          ' onmouseup="fkRelease(event)" ontouchend="fkRelease(event)"' +
          ' onmouseleave="fkRelease(event)">⚡ HOLD TO SHOOT</button>' +
        '<div id="fk-feedback"></div>' +
      '</div>' +
    '</div>';

  // ── Canvas setup ─────────────────────────────────────────
  cvs = document.getElementById('fk-canvas');
  var wrap = cvs.parentElement;

  function resize() {
    W = wrap.offsetWidth;
    H = Math.round(W * 0.72);
    cvs.width  = W;
    cvs.height = H;
    newKick();
  }

  function renderDots() {
    var d = document.getElementById('fk-dots');
    if (!d) return;
    var h = '';
    for (var i = 0; i < KICKS; i++) {
      var c = 'kick-dot';
      if (results[i] === 'goal') c += ' goal';
      else if (results[i] === 'miss' || results[i] === 'save') c += ' miss';
      else if (results[i] === 'post') c += ' post';
      h += '<div class="' + c + '"></div>';
    }
    d.innerHTML = h;
  }
  renderDots();

  // ── Scene constants (relative to W/H) ───────────────────
  function GX()  { return W * 0.18; }   // goal left x
  function GW()  { return W * 0.64; }   // goal width
  function GY()  { return H * 0.06; }   // goal top y
  function GH()  { return H * 0.3;  }   // goal height
  function BSX() { return W * 0.5;  }   // ball start x
  function BSY() { return H * 0.92; }   // ball start y
  function WY()  { return H * 0.52; }   // wall y (top of heads)
  function WW()  { return W * 0.18; }   // wall width

  var aimX, isDragging = false;
  aimX = W / 2;

  // ── Drag to aim ──────────────────────────────────────────
  function getX(e) {
    var r = cvs.getBoundingClientRect();
    return ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) * (W / r.width);
  }

  cvs.addEventListener('mousedown', function(e) { if (phase==='aim'||phase==='charge') { isDragging=true; aimX=getX(e); } });
  cvs.addEventListener('mousemove', function(e) { if (isDragging && (phase==='aim'||phase==='charge')) { aimX=Math.max(GX()-20,Math.min(GX()+GW()+20,getX(e))); } });
  cvs.addEventListener('mouseup',   function()  { isDragging=false; });
  cvs.addEventListener('touchstart',function(e) { e.preventDefault(); if(phase==='aim'||phase==='charge'){isDragging=true;aimX=getX(e);} },{passive:false});
  cvs.addEventListener('touchmove', function(e) { e.preventDefault(); if(isDragging&&(phase==='aim'||phase==='charge')){aimX=Math.max(GX()-20,Math.min(GX()+GW()+20,getX(e)));} },{passive:false});
  cvs.addEventListener('touchend',  function()  { isDragging=false; });

  // ── Curl ─────────────────────────────────────────────────
  window.fkSetCurl = function(d) {
    curl = d;
    ['l','n','r'].forEach(function(s) {
      var el = document.getElementById('fk-curl-' + s);
      if (el) el.classList.remove('active');
    });
    var map = {'-1':'l','0':'n','1':'r'};
    var active = document.getElementById('fk-curl-' + map[d]);
    if (active) active.classList.add('active');
  };

  // ── Charge ───────────────────────────────────────────────
  window.fkCharge = function(e) {
    if (phase !== 'aim') return;
    e.preventDefault();
    isCharging = true;
    phase = 'charge';
    power = 0;
    var btn = document.getElementById('fk-btn');
    if (btn) btn.classList.add('charging');
    chargeInt = setInterval(function() {
      power = Math.min(power + 2.2, 100);
      var bar = document.getElementById('fk-power-fill');
      if (bar) bar.style.width = power + '%';
    }, 35);
  };

  window.fkRelease = function(e) {
    if (!isCharging) return;
    isCharging = false;
    clearInterval(chargeInt);
    var btn = document.getElementById('fk-btn');
    if (btn) { btn.classList.remove('charging'); btn.disabled = true; btn.textContent = '...'; }
    launchFK();
  };

  function launchFK() {
    phase = 'fly';
    var spd = 3.5 + (power / 100) * 9;
    var dx  = aimX - BSX();
    var dy  = GY() + GH() * 0.5 - BSY();
    var dist = Math.sqrt(dx*dx + dy*dy) || 1;
    bx = BSX(); by = BSY();
    bvx = (dx / dist) * spd + wind * 0.1;
    bvy = (dy / dist) * spd;
    bcurl = curl * 0.15 * (power / 100);
    trajectory = [];
    keeperX = GX() + GW() * 0.5 + (Math.random() - 0.5) * GW() * 0.4;
    cancelAnimationFrame(animId);
    loop();
  }

  function newKick() {
    if (animId) cancelAnimationFrame(animId);
    wind  = parseFloat((Math.random() * 5 - 2.5).toFixed(1));
    power = 0; curl = 0;
    aimX  = W * 0.5;
    phase = 'aim';
    trajectory = [];
    bx = BSX(); by = BSY();

    // Update wind UI
    var wv = document.getElementById('fk-wind-val');
    var wa = document.getElementById('fk-wind-arrow');
    if (wv) wv.textContent = wind === 0 ? 'No wind' : Math.abs(wind).toFixed(1) + ' m/s';
    if (wa) wa.textContent = wind > 0 ? '→' : wind < 0 ? '←' : '—';
    if (wv) wv.style.color = Math.abs(wind) > 2 ? '#ff5e8a' : '#5edfff';

    // Reset curl UI
    fkSetCurl(0);

    var bar = document.getElementById('fk-power-fill');
    if (bar) bar.style.width = '0%';
    var btn = document.getElementById('fk-btn');
    if (btn) { btn.disabled = false; btn.textContent = '⚡ HOLD TO SHOOT'; }
    var hint = document.getElementById('fk-aim-hint');
    if (hint) hint.style.display = 'block';

    document.getElementById('fk-kick').textContent = (kick + 1) + '/' + KICKS;

    loop();
  }

  // ── Drawing functions ────────────────────────────────────

  function drawPitch() {
    // Sky
    var skyGrad = ctx.createLinearGradient(0, 0, 0, H * 0.5);
    skyGrad.addColorStop(0, '#0a1a0a');
    skyGrad.addColorStop(1, '#1a3a1a');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H * 0.55);

    // Pitch surface
    var pitchGrad = ctx.createLinearGradient(0, H * 0.45, 0, H);
    pitchGrad.addColorStop(0, '#1a3a0a');
    pitchGrad.addColorStop(1, '#2d5a14');
    ctx.fillStyle = pitchGrad;
    ctx.fillRect(0, H * 0.45, W, H * 0.55);

    // Pitch stripes
    for (var i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,.06)' : 'rgba(255,255,255,.025)';
      ctx.fillRect(i * (W/6), H * 0.45, W/6, H * 0.55);
    }

    // White lines
    ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 1.5;

    // Penalty area top line
    ctx.beginPath();
    ctx.moveTo(W * 0.08, H * 0.45);
    ctx.lineTo(W * 0.92, H * 0.45);
    ctx.stroke();

    // Side lines
    ctx.beginPath();
    ctx.moveTo(W * 0.08, H * 0.45);
    ctx.lineTo(W * 0.08, H);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(W * 0.92, H * 0.45);
    ctx.lineTo(W * 0.92, H);
    ctx.stroke();

    // Ball spot marker
    ctx.beginPath();
    ctx.arc(BSX(), BSY(), 4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.fill();

    // Stadium glow effect
    ctx.save();
    var glowGrad = ctx.createRadialGradient(W*0.5, H*0.3, 0, W*0.5, H*0.3, W*0.5);
    glowGrad.addColorStop(0, 'rgba(255,255,220,.04)');
    glowGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = glowGrad;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  function drawGoal() {
    var gx = GX(), gy = GY(), gw = GW(), gh = GH();

    // Net shadow
    ctx.fillStyle = 'rgba(0,0,0,.55)';
    ctx.fillRect(gx + 3, gy + 3, gw, gh);

    // Net background
    ctx.fillStyle = 'rgba(0,0,0,.45)';
    ctx.fillRect(gx, gy, gw, gh);

    // Net grid
    ctx.strokeStyle = 'rgba(255,255,255,.1)';
    ctx.lineWidth = .6;
    var gs = W * 0.04;
    for (var x = gx; x <= gx + gw; x += gs) {
      ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + gh * 0.15, gy + gh); ctx.stroke();
    }
    for (var y = gy; y <= gy + gh; y += gs * 0.7) {
      ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx + gw, y); ctx.stroke();
    }

    // Post shadow
    ctx.fillStyle = 'rgba(0,0,0,.4)';
    ctx.fillRect(gx + 4, gy + 4, W * 0.022, gh + 2);
    ctx.fillRect(gx + gw - W * 0.012, gy + 4, W * 0.022, gh + 2);

    // Posts (white, rounded)
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#dddddd';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(gx, gy, W * 0.022, gh, 3);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(gx + gw - W * 0.022, gy, W * 0.022, gh, 3);
    ctx.fill(); ctx.stroke();

    // Crossbar
    ctx.beginPath();
    ctx.roundRect(gx, gy, gw, H * 0.028, 3);
    ctx.fill(); ctx.stroke();

    // Post shine
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    ctx.fillRect(gx + 2, gy + 4, W * 0.004, gh * 0.7);
  }

  function drawWall() {
    var wy  = WY();
    var ww  = WW();
    var wx0 = W * 0.5 - ww * 0.5;
    var nmen = 5;
    var mw = ww / nmen;

    // Jersey colours for the 5-man wall
    var colours = ['#1e40af','#1e40af','#dc2626','#1e40af','#1e40af'];

    for (var i = 0; i < nmen; i++) {
      var mx = wx0 + i * mw + mw * 0.5;
      var alpha = (curl === -1 && i <= 1) || (curl === 1 && i >= 3) ? 0.3 : 1;
      ctx.globalAlpha = alpha;

      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,.3)';
      ctx.fillRect(mx - mw*0.4 + 2, wy - H*0.12 + 2, mw*0.8, H*0.12 + H*0.08);

      // Body / jersey
      var jGrad = ctx.createLinearGradient(mx - mw*0.38, wy - H*0.12, mx + mw*0.38, wy);
      jGrad.addColorStop(0, colours[i]);
      jGrad.addColorStop(1, colours[i] + 'cc');
      ctx.fillStyle = jGrad;
      ctx.beginPath();
      ctx.roundRect(mx - mw*0.38, wy - H*0.12, mw*0.76, H*0.12, [0, 0, 2, 2]);
      ctx.fill();

      // Shorts
      ctx.fillStyle = '#111827';
      ctx.fillRect(mx - mw*0.35, wy, mw*0.7, H*0.07);

      // Legs
      ctx.fillStyle = '#c8905a';
      ctx.fillRect(mx - mw*0.28, wy + H*0.07, mw*0.22, H*0.07);
      ctx.fillRect(mx + mw*0.06, wy + H*0.07, mw*0.22, H*0.07);

      // Head
      var hGrad = ctx.createRadialGradient(mx - mw*0.06, wy - H*0.155, 0, mx, wy - H*0.14, mw*0.27);
      hGrad.addColorStop(0, '#e0a070');
      hGrad.addColorStop(1, '#a06030');
      ctx.fillStyle = hGrad;
      ctx.beginPath();
      ctx.arc(mx, wy - H * 0.155, mw * 0.27, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawKeeper() {
    if (phase !== 'aim' && phase !== 'charge') return;
    var ky = GY() + GH() * 0.1;
    var kh = GH() * 0.85;
    var kw = GW() * 0.1;

    // Sway
    var sway = Math.sin(Date.now() / 700) * GW() * 0.18;
    var kx = keeperX !== undefined ? keeperX : GX() + GW() * 0.5;
    if (phase === 'aim') kx = GX() + GW() * 0.5 + sway;

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,.25)';
    ctx.fillRect(kx - kw*0.6 + 3, ky + 3, kw*1.2, kh);

    // Jersey (green for keeper)
    var kGrad = ctx.createLinearGradient(kx - kw*0.6, ky, kx + kw*0.6, ky + kh*0.6);
    kGrad.addColorStop(0, '#16a34a'); kGrad.addColorStop(1, '#15803d');
    ctx.fillStyle = kGrad;
    ctx.beginPath();
    ctx.roundRect(kx - kw*0.6, ky + kh*0.2, kw*1.2, kh*0.55, 3);
    ctx.fill();

    // Shorts
    ctx.fillStyle = '#111827';
    ctx.fillRect(kx - kw*0.55, ky + kh*0.75, kw*1.1, kh*0.15);

    // Gloves
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.roundRect(kx - kw*1.1, ky + kh*0.25, kw*0.55, kh*0.22, 3);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(kx + kw*0.55, ky + kh*0.25, kw*0.55, kh*0.22, 3);
    ctx.fill();

    // Head
    var khGrad = ctx.createRadialGradient(kx - kw*0.1, ky + kh*0.08, 0, kx, ky + kh*0.14, kw*0.58);
    khGrad.addColorStop(0, '#e0a070'); khGrad.addColorStop(1, '#a06030');
    ctx.fillStyle = khGrad;
    ctx.beginPath();
    ctx.arc(kx, ky + kh * 0.12, kw * 0.58, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#1a1a1a';
    ctx.beginPath(); ctx.arc(kx - kw*0.2, ky + kh*0.1, kw*0.1, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(kx + kw*0.2, ky + kh*0.1, kw*0.1, 0, Math.PI*2); ctx.fill();
  }

  function drawBall(x, y) {
    var r = W * 0.034;
    // Scale ball based on y position (perspective)
    var progress = (by - BSY()) / (GY() - BSY());
    var scale = 1 - progress * 0.4;
    var r2 = r * Math.max(0.3, scale);

    // Shadow
    ctx.save();
    ctx.globalAlpha = .3 * scale;
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.ellipse(x, y + r2 * 0.3, r2 * 1.1, r2 * 0.35, 0, 0, Math.PI*2);
    ctx.fill();
    ctx.restore();

    // Ball gradient
    var bGrad = ctx.createRadialGradient(x - r2*0.3, y - r2*0.3, 0, x, y, r2);
    bGrad.addColorStop(0, '#ffffff');
    bGrad.addColorStop(0.7, '#eeeeee');
    bGrad.addColorStop(1, '#cccccc');
    ctx.fillStyle = bGrad;
    ctx.beginPath();
    ctx.arc(x, y, r2, 0, Math.PI*2);
    ctx.fill();

    // Pentagons
    ctx.fillStyle = 'rgba(0,0,0,.7)';
    var t = Date.now() / 200;
    var pts = [
      {a: t,       d: r2*0.38},
      {a: t+1.26,  d: r2*0.55},
      {a: t+2.51,  d: r2*0.55},
      {a: t+3.77,  d: r2*0.55},
      {a: t+5.03,  d: r2*0.55},
    ];
    pts.forEach(function(p) {
      ctx.beginPath();
      ctx.arc(x + Math.cos(p.a)*p.d, y + Math.sin(p.a)*p.d, r2*0.18, 0, Math.PI*2);
      ctx.fill();
    });

    // Shine
    ctx.fillStyle = 'rgba(255,255,255,.6)';
    ctx.beginPath();
    ctx.ellipse(x - r2*0.28, y - r2*0.3, r2*0.2, r2*0.14, -0.5, 0, Math.PI*2);
    ctx.fill();
  }

  function drawAimLine() {
    if (phase !== 'aim' && phase !== 'charge') return;
    ctx.save();
    ctx.strokeStyle = 'rgba(184,255,87,.4)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([7, 6]);
    ctx.beginPath();
    ctx.moveTo(BSX(), BSY());
    ctx.lineTo(aimX, GY() + GH() * 0.5);
    ctx.stroke();
    ctx.setLineDash([]);

    // Target circle
    ctx.strokeStyle = 'rgba(184,255,87,.8)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(aimX, GY() + GH() * 0.5, W * 0.03, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(184,255,87,.2)';
    ctx.fill();
    ctx.restore();
  }

  function drawTrajectory() {
    if (trajectory.length < 3) return;
    ctx.save();
    ctx.strokeStyle = 'rgba(94,223,255,.2)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([3, 5]);
    ctx.beginPath();
    trajectory.forEach(function(p, i) { i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y); });
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  function drawWindArrow() {
    if (wind === 0 || (phase !== 'aim' && phase !== 'charge')) return;
    var ay = GY() + GH() + H * 0.05;
    var al = Math.abs(wind) * (W * 0.06);
    var dir = wind > 0 ? 1 : -1;
    ctx.save();
    ctx.strokeStyle = 'rgba(94,223,255,.5)';
    ctx.fillStyle   = 'rgba(94,223,255,.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(W * 0.5, ay);
    ctx.lineTo(W * 0.5 + al * dir, ay);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(W * 0.5 + al * dir, ay);
    ctx.lineTo(W * 0.5 + (al - 8) * dir, ay - 5);
    ctx.lineTo(W * 0.5 + (al - 8) * dir, ay + 5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // ── Main loop ────────────────────────────────────────────
  function loop() {
    if (!ctx) return;
    ctx.clearRect(0, 0, W, H);

    drawPitch();
    drawGoal();
    drawWall();
    drawKeeper();
    drawTrajectory();
    drawAimLine();
    drawWindArrow();

    if (phase === 'fly') {
      bvx += bcurl;
      bvy += H * 0.0006;
      bx  += bvx;
      by  += bvy;
      trajectory.push({x: bx, y: by});

      // Collision detection
      var wx0 = W*0.5 - WW()*0.5, wx1 = wx0 + WW();
      var wallHit = bx > wx0 && bx < wx1 && by >= WY() - H*0.14 && by <= WY() + H*0.08;
      var gx = GX(), gw = GW(), gy = GY(), gh = GH();
      var inGoal  = bx > gx + W*0.02 && bx < gx + gw - W*0.02 && by > gy + H*0.025 && by < gy + gh;
      var hitPost = (Math.abs(bx - gx) < W*0.025 || Math.abs(bx - (gx+gw)) < W*0.025) && by > gy && by < gy+gh;
      var hitBar  = Math.abs(by - gy) < H*0.025 && bx > gx && bx < gx+gw;
      var missed  = bx < -W*0.1 || bx > W*1.1 || by > H*1.05;

      if (wallHit || inGoal || hitPost || hitBar || missed) {
        phase = 'result';
        kick++;
        document.getElementById('fk-kick').textContent = Math.min(kick+1, KICKS) + '/' + KICKS;

        var result, fbCls, fbTitle, fbDesc;
        if (wallHit) {
          result='miss'; fbCls='miss-fb'; fbTitle='🧱 Blocked by Wall';
          fbDesc = curl !== 0 ? 'Good idea using curl, but not enough. Try aiming wider around the wall.' : 'Use Curl Left or Curl Right to bend it around the wall.';
        } else if (hitPost) {
          result='post'; fbCls='post-fb'; fbTitle='🔔 Hit the Post!';
          fbDesc = 'Agonisingly close! A fraction more central and it\'s in.';
        } else if (hitBar) {
          result='post'; fbCls='post-fb'; fbTitle='🔔 Off the Bar!';
          fbDesc = 'Aim slightly lower. The crossbar is not your friend.';
        } else if (inGoal) {
          result='goal'; score++;
          fbCls='goal-fb'; fbTitle='⚽ GOAL!';
          var pwr = power > 75 ? 'Thunderous strike! ' : power > 50 ? 'Great technique. ' : 'Well placed. ';
          fbDesc = pwr + (curl !== 0 ? 'The curl made it impossible to save.' : 'Clean and accurate.');
          document.getElementById('fk-score').textContent = score;
          if (typeof playGoal === 'function') playGoal();
          if (typeof confetti !== 'undefined') confetti({particleCount:70, spread:55, origin:{y:.4}});
        } else {
          result='miss'; fbCls='miss-fb'; fbTitle='😤 Off Target';
          fbDesc = power < 40 ? 'More power needed — aim the cursor at your target and hold longer.' : 'Adjust your aim. Drag the target into the goal before shooting.';
        }

        results.push(result);
        renderDots();

        var fb = document.getElementById('fk-feedback');
        if (fb) {
          fb.innerHTML =
            '<div class="g-feedback ' + fbCls + '">' +
              '<div class="fb-title" style="color:' + (result==='goal'?'#b8ff57':result==='post'?'#ffb627':'#ff5e8a') + ';">' + fbTitle + '</div>' +
              '<div class="fb-desc">' + fbDesc + '</div>' +
            '</div>' +
            '<button class="next-btn" onclick="fkNext()">' + (kick >= KICKS ? 'See Results →' : 'Next Kick →') + '</button>';
        }

        var hint = document.getElementById('fk-aim-hint');
        if (hint) hint.style.display = 'none';
      }
    }

    drawBall(bx, by);
    animId = requestAnimationFrame(loop);
  }

  window.fkNext = function() {
    var fb = document.getElementById('fk-feedback');
    if (fb) fb.innerHTML = '';
    if (kick >= KICKS) {
      cancelAnimationFrame(animId);
      _gameResult(container, 'freekick', score, KICKS);
      return;
    }
    newKick();
  };

  // Resize observer
  var ro = new ResizeObserver(function() {
    var newW = wrap.offsetWidth;
    if (newW !== W && newW > 0) resize();
  });
  ro.observe(wrap);

  window._activeGameCleanup = function() {
    cancelAnimationFrame(animId);
    clearInterval(chargeInt);
    ro.disconnect();
  };

  ctx = cvs.getContext('2d');
  resize();
}

// ══════════════════════════════════════════════════════════════
//  REGISTER — override showGame dispatcher for both games
// ══════════════════════════════════════════════════════════════

// Definitive showGame dispatcher — loads last, wins
window.showGame = function(name) {
  var container = document.getElementById('game-container');
  if (!container) return;

  // Cleanup previous game
  if (window._activeGameCleanup) {
    try { window._activeGameCleanup(); } catch(e) {}
    window._activeGameCleanup = null;
  }

  // Update title
  var titleEl = document.getElementById('gameTitle');
  var meta = (typeof GAME_META !== 'undefined' && GAME_META[name]) || {};
  if (titleEl) titleEl.textContent = (meta.emoji || '') + ' ' + (meta.name || name);

  container.innerHTML = '';
  if (typeof showScreen === 'function') showScreen('s-games');

  // Route to correct game builder
  var builders = {
    penalty:  function() { buildPenaltyGame(container); },
    freekick: function() { buildFreeKickGame(container); },
    offside:  function() { if(typeof buildOffsideGame==='function') buildOffsideGame(container); },
    rondo:    function() { if(typeof buildRondoGame==='function')   buildRondoGame(container); },
    scanning: function() { if(typeof buildScanningGame==='function')buildScanningGame(container); },
    header:   function() { if(typeof buildHeaderGame==='function')  buildHeaderGame(container); },
  };

  if (builders[name]) builders[name]();
  else container.innerHTML = '<div style="padding:2rem;text-align:center;color:rgba(255,255,255,.4);">Coming soon!</div>';
};

window.buildPenaltyGame  = buildPenaltyGame;
window.buildFreeKickGame = buildFreeKickGame;
