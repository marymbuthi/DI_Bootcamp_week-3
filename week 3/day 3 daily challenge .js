<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Mad Libs Game</title>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;600;700&display=swap" rel="stylesheet"/>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: 'Nunito', sans-serif;
      background: #f5f4ff;
      color: #1a1a2e;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 2rem 1rem 4rem;
    }

    header {
      text-align: center;
      margin-bottom: 2rem;
    }

    header h1 {
      font-family: 'Fredoka One', cursive;
      font-size: clamp(2.4rem, 6vw, 3.8rem);
      background: linear-gradient(135deg, #7F77DD, #D4537E, #378ADD);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      line-height: 1.1;
    }

    header p {
      margin-top: 0.4rem;
      color: #888;
      font-size: 0.95rem;
    }

    .game-wrapper {
      width: 100%;
      max-width: 560px;
    }

    /* Progress bar */
    .progress-bar {
      display: flex;
      gap: 6px;
      margin-bottom: 1.5rem;
    }

    .progress-step {
      height: 5px;
      flex: 1;
      background: #ddd;
      border-radius: 99px;
      transition: background 0.3s;
    }

    .progress-step.done   { background: #7F77DD; }
    .progress-step.active { background: #AFA9EC; }

    /* Screens */
    .screen { display: none; }
    .screen.active { display: block; }

    /* Word entry card */
    .word-stage {
      min-height: 270px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 2rem 1.5rem;
      background: #fff;
      border-radius: 16px;
      border: 1px solid #e8e8f0;
      box-shadow: 0 4px 24px rgba(127,119,221,0.08);
      margin-bottom: 1rem;
    }

    .word-type-badge {
      display: inline-block;
      padding: 3px 12px;
      border-radius: 99px;
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-bottom: 14px;
    }

    .word-prompt {
      font-family: 'Fredoka One', cursive;
      font-size: 1.6rem;
      color: #1a1a2e;
      margin-bottom: 6px;
    }

    .word-hint {
      font-size: 0.85rem;
      color: #999;
      margin-bottom: 22px;
    }

    .word-input {
      width: 100%;
      max-width: 320px;
      font-family: 'Nunito', sans-serif;
      font-size: 1.15rem;
      font-weight: 700;
      text-align: center;
      padding: 10px 16px;
      border-radius: 10px;
      border: 2px solid #e0dff8;
      background: #fafafe;
      color: #1a1a2e;
      outline: none;
      transition: border-color 0.2s, box-shadow 0.2s;
    }

    .word-input:focus {
      border-color: #7F77DD;
      box-shadow: 0 0 0 3px rgba(127,119,221,0.15);
      background: #fff;
    }

    .word-input.shake {
      animation: shake 0.3s ease;
      border-color: #E24B4A;
    }

    @keyframes shake {
      0%,100% { transform: translateX(0); }
      25%      { transform: translateX(-7px); }
      75%      { transform: translateX(7px); }
    }

    /* Nav row */
    .nav-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .word-counter {
      font-size: 0.82rem;
      color: #aaa;
      font-weight: 600;
    }

    .btn-row { display: flex; gap: 8px; }

    button {
      font-family: 'Nunito', sans-serif;
      font-size: 0.9rem;
      font-weight: 700;
      padding: 9px 20px;
      border-radius: 99px;
      border: 1.5px solid #ddd;
      background: #fff;
      color: #444;
      cursor: pointer;
      transition: background 0.15s, transform 0.1s, box-shadow 0.15s;
    }

    button:hover {
      background: #f5f4ff;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }

    button:active { transform: scale(0.97); }

    button.primary {
      background: #7F77DD;
      color: #fff;
      border-color: #7F77DD;
    }

    button.primary:hover {
      background: #534AB7;
      border-color: #534AB7;
    }

    /* Story screen */
    .collected-words {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 1.2rem;
    }

    .word-chip {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 4px 10px;
      border-radius: 99px;
      font-size: 12px;
      border: 1px solid #ececec;
      background: #fff;
      color: #888;
    }

    .chip-val {
      font-weight: 700;
      color: #1a1a2e;
    }

    .story-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 0.8rem;
      flex-wrap: wrap;
      gap: 6px;
    }

    .story-label {
      font-family: 'Fredoka One', cursive;
      font-size: 1.1rem;
      color: #534AB7;
    }

    .story-dots {
      display: flex;
      gap: 7px;
      align-items: center;
    }

    .dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: #ddd;
      cursor: pointer;
      transition: background 0.2s, transform 0.15s;
    }

    .dot:hover   { transform: scale(1.3); }
    .dot.active  { background: #7F77DD; }

    .story-box {
      background: #fff;
      border-radius: 16px;
      border: 1px solid #e8e8f0;
      box-shadow: 0 4px 24px rgba(127,119,221,0.07);
      padding: 1.4rem 1.6rem;
      font-size: 1rem;
      line-height: 1.9;
      color: #2a2a3e;
      margin-bottom: 1rem;
      animation: fadeUp 0.35s ease;
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(8px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    /* Highlighted words */
    .hl { font-weight: 700; padding: 1px 5px; border-radius: 4px; }
    .hl-name      { background: #EEEDFE; color: #3C3489; }
    .hl-place     { background: #E1F5EE; color: #085041; }
    .hl-animal    { background: #EAF3DE; color: #27500A; }
    .hl-noun      { background: #FAECE7; color: #712B13; }
    .hl-verb      { background: #FAEEDA; color: #633806; }
    .hl-adjective { background: #E6F1FB; color: #0C447C; }
    .hl-food      { background: #FBEAF0; color: #72243E; }
    .hl-number    { background: #F1EFE8; color: #444441; }

    /* Reactions */
    .reaction-row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-bottom: 1.2rem;
    }

    .reaction-btn {
      font-size: 0.82rem;
      padding: 6px 14px;
      border-radius: 99px;
      border: 1.5px solid #e0dff8;
      background: #fff;
      color: #666;
    }

    .reaction-btn.picked {
      background: #EEEDFE;
      color: #3C3489;
      border-color: #AFA9EC;
    }

    /* Action row */
    .action-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 0.5rem;
    }
  </style>
</head>
<body>

<header>
  <h1>🎲 Mad Libs</h1>
  <p>Fill in the blanks — the sillier the better!</p>
</header>

<div class="game-wrapper">

  <!-- Progress bar -->
  <div class="progress-bar" id="pbar"></div>

  <!-- SCREEN 1: Word entry -->
  <div class="screen active" id="screen-words">
    <div class="word-stage">
      <div class="word-type-badge" id="badge"></div>
      <div class="word-prompt" id="prompt"></div>
      <div class="word-hint" id="hint"></div>
      <input class="word-input" id="word-input" type="text" autocomplete="off" spellcheck="false" />
    </div>
    <div class="nav-row">
      <span class="word-counter" id="counter"></span>
      <div class="btn-row">
        <button id="back-btn" onclick="goBack()">← Back</button>
        <button class="primary" id="next-btn" onclick="goNext()">Next →</button>
      </div>
    </div>
  </div>

  <!-- SCREEN 2: Story -->
  <div class="screen" id="screen-story">
    <div class="collected-words" id="chips"></div>

    <div class="story-nav">
      <div class="story-label" id="story-label"></div>
      <div class="story-dots" id="story-dots"></div>
    </div>

    <div class="story-box" id="story-box"></div>

    <div class="reaction-row" id="reactions"></div>

    <div class="action-row">
      <button onclick="restartGame()">↩ Start over</button>
      <div class="btn-row">
        <button onclick="shuffleStory()">🔀 Shuffle</button>
      </div>
    </div>
  </div>

</div>

<script>
  /* Field definitions */
  var FIELDS = [
    { id:'name',      label:"Person's name",   hint:"Any name — real or made-up",        badge:"name",      color:"#7F77DD" },
    { id:'place',     label:"A place",          hint:"City, country, or imaginary world",  badge:"place",     color:"#1D9E75" },
    { id:'animal',    label:"An animal",        hint:"Wild, domestic, or mythical",        badge:"animal",    color:"#639922" },
    { id:'noun',      label:"A noun",           hint:"Any person, place, or thing",        badge:"noun",      color:"#D85A30" },
    { id:'verb',      label:"A verb",           hint:"An action word — sillier = better",  badge:"verb",      color:"#BA7517" },
    { id:'adjective', label:"An adjective",     hint:"A describing word",                  badge:"adjective", color:"#378ADD" },
    { id:'food',      label:"A food",           hint:"Snack, meal, or bizarre delicacy",   badge:"food",      color:"#D4537E" },
    { id:'number',    label:"A number",         hint:"Any number you like",                badge:"number",    color:"#888780" }
  ];

  /* State */
  var values         = {};
  var step           = 0;
  var storyIndex     = 0;
  var stories        = [];
  var pickedReaction = null;

  /* Helper: wrap a word in a coloured highlight span */
  function hl(word, type) {
    return '<span class="hl hl-' + type + '">' + word + '</span>';
  }

  /* Build all 3 story templates using collected values */
  function buildStories() {
    var n  = values.name;
    var pl = values.place;
    var an = values.animal;
    var no = values.noun;
    var v  = values.verb;
    var ad = values.adjective;
    var fo = values.food;
    var nu = values.number;

    return [
      {
        emoji: "🌍",
        label: "The great adventure",
        text: 'Once upon a time, ' + hl(n,'name') + ' woke up to find a ' + hl(ad,'adjective') + ' ' + hl(an,'animal') +
              ' sitting on their ' + hl(no,'noun') + '. "What on earth?!" they gasped, dropping their ' + hl(fo,'food') +
              ' all over the floor. The ' + hl(an,'animal') + ' looked up calmly and said: "We must ' + hl(v,'verb') +
              ' at once — the fate of ' + hl(pl,'place') + ' depends on it!" ' + hl(n,'name') +
              ' counted to ' + hl(nu,'number') + ', grabbed the ' + hl(no,'noun') +
              ', and together they sprinted into the most ' + hl(ad,'adjective') + ' sunset the world had ever seen.'
      },
      {
        emoji: "🍽️",
        label: "The mysterious restaurant",
        text: 'The only restaurant in ' + hl(pl,'place') + ' served exactly one dish: ' + hl(fo,'food') +
              ' à la ' + hl(an,'animal') + '. ' + hl(n,'name') + ' had waited ' + hl(nu,'number') +
              ' years for a reservation. When the plate arrived — balanced on a ' + hl(ad,'adjective') + ' ' + hl(no,'noun') +
              ' — the waiter began to ' + hl(v,'verb') + ' right there at the table. ' + hl(n,'name') +
              ' took one bite and burst into tears. It tasted exactly like childhood in ' + hl(pl,'place') + '.'
      },
      {
        emoji: "👽",
        label: "Mission to the unknown",
        text: 'The mission briefing was blunt: fly to ' + hl(pl,'place') + ', retrieve the ' + hl(ad,'adjective') + ' ' +
              hl(no,'noun') + ', and under no circumstances ' + hl(v,'verb') + ' near the ' + hl(an,'animal') + '. ' +
              hl(n,'name') + ' had completed ' + hl(nu,'number') + ' missions before — but never one requiring ' +
              hl(fo,'food') + ' as a peace offering. As the ship touched down, a ' + hl(ad,'adjective') + ' ' +
              hl(an,'animal') + ' stepped from the shadows holding a ' + hl(no,'noun') + ', and whispered: "We\'ve been expecting you, ' +
              hl(n,'name') + '. Did you bring the ' + hl(fo,'food') + '?"'
      }
    ];
  }

  /* Render the 8-step progress bar */
  function renderProgress() {
    var pbar = document.getElementById('pbar');
    pbar.innerHTML = '';
    for (var i = 0; i < FIELDS.length; i++) {
      var d = document.createElement('div');
      d.className = 'progress-step' + (i < step ? ' done' : i === step ? ' active' : '');
      pbar.appendChild(d);
    }
  }

  /* Render the current word-entry step */
  function renderWordStep() {
    var f = FIELDS[step];

    var badge = document.getElementById('badge');
    badge.textContent      = f.badge;
    badge.style.background = f.color + '22';
    badge.style.color      = f.color;

    document.getElementById('prompt').textContent   = f.label;
    document.getElementById('hint').textContent     = f.hint;
    document.getElementById('counter').textContent  = (step + 1) + ' of ' + FIELDS.length;
    document.getElementById('next-btn').textContent = step === FIELDS.length - 1 ? '🎉 Generate story' : 'Next →';
    document.getElementById('back-btn').style.display = step === 0 ? 'none' : '';

    var inp = document.getElementById('word-input');
    inp.value       = values[f.id] || '';
    inp.placeholder = 'type your ' + f.badge + '...';
    inp.classList.remove('shake');
    setTimeout(function() { inp.focus(); }, 50);
  }

  /* Advance to next step (with validation) */
  function goNext() {
    var f   = FIELDS[step];
    var inp = document.getElementById('word-input');
    var val = inp.value.trim();

    if (!val) {
      inp.classList.remove('shake');
      void inp.offsetWidth;           // force reflow to restart animation
      inp.classList.add('shake');
      console.warn('Mad Libs: field "' + f.id + '" is empty.');
      return;
    }

    values[f.id] = val;
    console.log('Collected:', f.id, '=', val);

    if (step < FIELDS.length - 1) {
      step++;
      renderProgress();
      renderWordStep();
    } else {
      showStory();
    }
  }

  /* Go back one step */
  function goBack() {
    if (step > 0) {
      step--;
      renderProgress();
      renderWordStep();
    }
  }

  /* Enter key advances the step */
  document.getElementById('word-input').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') { goNext(); }
  });

  /* Switch to the story screen */
  function showStory() {
    document.getElementById('screen-words').classList.remove('active');
    document.getElementById('screen-story').classList.add('active');
    document.getElementById('pbar').style.display = 'none';

    console.log('All values:', values);

    stories = buildStories();

    /* Fisher-Yates shuffle so the first story shown is random */
    for (var i = stories.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = stories[i]; stories[i] = stories[j]; stories[j] = tmp;
    }
    storyIndex = 0;

    renderChips();
    renderStoryDots();
    renderCurrentStory();
  }

  /* Render word chips above the story */
  function renderChips() {
    var chips = document.getElementById('chips');
    chips.innerHTML = '';
    FIELDS.forEach(function(f) {
      var c = document.createElement('div');
      c.className = 'word-chip';
      c.innerHTML = '<span style="color:' + f.color + ';font-size:10px;font-weight:700;text-transform:uppercase;">' +
                    f.badge + '</span><span class="chip-val">' + values[f.id] + '</span>';
      chips.appendChild(c);
    });
  }

  /* Render clickable story-selector dots */
  function renderStoryDots() {
    var dots = document.getElementById('story-dots');
    dots.innerHTML = '';
    stories.forEach(function(_, i) {
      var d = document.createElement('div');
      d.className = 'dot' + (i === storyIndex ? ' active' : '');
      d.onclick = (function(idx) {
        return function() { storyIndex = idx; renderCurrentStory(); };
      })(i);
      dots.appendChild(d);
    });
  }

  /* Display the currently selected story */
  function renderCurrentStory() {
    var s = stories[storyIndex];
    document.getElementById('story-label').textContent = s.emoji + ' ' + s.label;
    document.getElementById('story-box').innerHTML     = s.text;
    renderStoryDots();
    renderReactions();
  }

  /* Cycle to the next story */
  function shuffleStory() {
    storyIndex = (storyIndex + 1) % stories.length;
    renderCurrentStory();
  }

  /* Render toggleable emoji reaction buttons */
  var REACTIONS = ['Hilarious', ' Surprising', '🤔 Weird', '❤️ Love it'];

  function renderReactions() {
    var row = document.getElementById('reactions');
    row.innerHTML = '';
    REACTIONS.forEach(function(r) {
      var b = document.createElement('button');
      b.className = 'reaction-btn' + (pickedReaction === r ? ' picked' : '');
      b.textContent = r;
      b.onclick = (function(reaction) {
        return function() {
          pickedReaction = (pickedReaction === reaction) ? null : reaction;
          renderReactions();
        };
      })(r);
      row.appendChild(b);
    });
  }

  /* Reset everything back to step 0 */
  function restartGame() {
    step           = 0;
    storyIndex     = 0;
    pickedReaction = null;
    values         = {};

    document.getElementById('screen-story').classList.remove('active');
    document.getElementById('screen-words').classList.add('active');
    document.getElementById('pbar').style.display = '';

    renderProgress();
    renderWordStep();
  }

  /* Initialise */
  renderProgress();
  renderWordStep();
</script>

</body>
</html>