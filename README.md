<!doctype html>
<html lang="en">
<head>
  <!-- Site settings: edit the title and description below. -->
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#090b17">
  <meta name="description" content="The personal game developer portfolio of Your Name.">
  <title>Your Name — Pixel Game Developer</title>

  <!-- The fonts load from Google Fonts. The page still works if fonts are unavailable. -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">

  <style>
    /* Pixel-art visual theme, layered over the original readable layout. */
    @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

    /* ---------------------------------------------------------
       DESIGN SETTINGS
       You can change the main colors here. The rest of the CSS
       controls how the page is arranged and how it looks.
       --------------------------------------------------------- */
    :root {
      --background: #090b17;
      --panel: #111427;
      --text: #f1f2ff;
      --muted-text: #a2a6c4;
      --cyan: #58f6ed;
      --pink: #ff4fc8;
      --yellow: #f4f774;
      --line: #343956;
      --mono-font: 'DM Mono', monospace;
      --main-font: 'Press Start 2P', 'DM Mono', monospace;
    }

    /* Basic setup shared by the whole page. */
    * { box-sizing: border-box; }
    html, body { image-rendering: pixelated; }
    html { scroll-behavior: smooth; scroll-padding-top: 88px; }
    body {
      margin: 0;
      color: var(--text);
      font-family: var(--main-font);
      background: #080812;
      isolation: isolate;
      overflow-x: clip;
    }

    /* These fixed layers reproduce the original background and scroll trails.
       The canvas stays behind page content, even while the stars are warping. */
    #space-backdrop {
      position: fixed;
      inset: -30px;
      z-index: 0;
      pointer-events: none;
      background:
        radial-gradient(ellipse at 22% 25%, #45206f 0%, #24133f 24%, transparent 52%),
        radial-gradient(ellipse at 78% 68%, #203a7a 0%, #142552 25%, transparent 53%),
        linear-gradient(145deg, #080811 4%, #100d24 48%, #080b19 100%);
      opacity: .9;
      animation: space-drift 38s ease-in-out infinite alternate;
      image-rendering: pixelated;
    }
    #star-motion {
      position: fixed;
      inset: 0;
      z-index: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }
    @keyframes space-drift {
      from { transform: translate3d(-10px, -8px, 0) scale(1.04); }
      to { transform: translate3d(10px, 8px, 0) scale(1.08); }
    }

    /* Keep the header and page content above the background layers. */
    body > header { position: relative; z-index: 15; }
    body > main, body > footer { position: relative; z-index: 1; }
    a { color: inherit; }
    button { font: inherit; }
    .wrap { width: min(1080px, calc(100% - 40px)); margin: 0 auto; }

    /* Top navigation. Change the name and navigation labels in the HTML below. */
    .topbar {
      position: sticky;
      top: 0;
      z-index: 15;
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      max-width: none;
      margin: 0;
      padding: 23px max(20px, calc((100vw - 1080px) / 2));
      border-bottom: 1px solid var(--line);
      background: #090b17;
    }
    .brand { display: flex; gap: 11px; align-items: center; text-decoration: none; font-weight: 700; }
    .brand-mark {
      width: 34px; height: 34px; display: grid; place-items: center;
      color: var(--background); background: var(--cyan); font-size: 20px;
      box-shadow: 0 0 20px #58f6ed66;
    }
    .nav { display: flex; gap: 28px; align-items: center; font: 11px var(--mono-font); text-transform: uppercase; letter-spacing: .08em; }
    .nav a {
      position: relative;
      padding: 8px 0 10px;
      color: #c0c4dc;
      border-bottom: 1px solid #3a3e5e;
      text-decoration: none;
      transition: color .15s, border-color .15s;
    }
    .nav a:hover { color: var(--cyan); }
    .nav a[aria-current="location"] {
      color: #fff4ff;
      border-bottom: 2px solid var(--pink);
    }
    .nav a[aria-current="location"]::after {
      content: '';
      position: absolute;
      bottom: -5px;
      left: calc(50% - 4px);
      width: 8px;
      height: 8px;
      background: var(--pink);
      transform: rotate(45deg);
    }

    /* Intro section and arcade cabinet illustration. */
    .hero {
      display: grid; grid-template-columns: 1.05fr .95fr; gap: 35px;
      align-items: center; padding: 82px 0 90px;
    }
    .eyebrow { display: flex; align-items: center; gap: 10px; color: var(--cyan); font: 11px var(--mono-font); letter-spacing: .16em; text-transform: uppercase; }
    .eyebrow::before, .eyebrow::after { content: ''; flex: 1; min-width: 21px; height: 1px; background: var(--cyan); box-shadow: 0 0 8px var(--cyan); }
    h1 { margin: 22px 0 24px; font-size: clamp(55px, 8vw, 98px); line-height: .91; letter-spacing: -.075em; text-transform: uppercase; }
    h1 .outline { color: transparent; -webkit-text-stroke: 1.5px var(--pink); }
    .hero-copy { max-width: 430px; margin: 0 0 29px; color: #aeb2cc; font-size: 16px; line-height: 1.7; }
    .actions { display: flex; align-items: center; gap: 17px; flex-wrap: wrap; }
    .button {
      display: inline-flex; align-items: center; justify-content: center; gap: 9px;
      padding: 14px 17px; color: #071013; background: var(--cyan); border: 1px solid var(--cyan);
      font: 11px var(--mono-font); text-decoration: none; text-transform: uppercase;
      transition: transform .15s, box-shadow .15s;
    }
    .button:hover { transform: translateY(-3px); box-shadow: 0 0 25px #58f6ed66; }
    .text-link { padding: 0 0 4px; border: 0; border-bottom: 1px solid var(--pink); background: transparent; color: #d2d5eb; font: 11px var(--mono-font); text-decoration: none; text-transform: uppercase; cursor: pointer; }
    button:focus-visible, a:focus-visible { outline: 2px solid var(--cyan); outline-offset: 4px; }

    /* The arcade cabinet is drawn with CSS shapes; no image files to manage. */
    .arcade { min-height: 365px; position: relative; display: grid; place-items: center; perspective: 800px; }
    .machine { width: min(100%, 400px); aspect-ratio: 1.07; position: relative; padding: 19px; border: 1px solid #70759b; background: linear-gradient(145deg, #272b49, #121529 48%, #090b17); transform: rotateY(-7deg) rotateX(2deg); box-shadow: 14px 17px 0 #03040a, 0 0 45px #8769ff21; }
    .machine::before, .machine::after { content: ''; position: absolute; top: 8px; width: 13px; height: 13px; border-radius: 50%; background: #8589aa; }
    .machine::before { left: 9px; } .machine::after { right: 9px; }
    .screen { height: 72%; position: relative; overflow: hidden; display: grid; place-items: center; border: 3px solid #6b7197; background: radial-gradient(ellipse at 50% 110%, #ff4fc822, transparent 46%), linear-gradient(#111632, #100b27); }
    .screen::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: repeating-linear-gradient(transparent 0 3px, #090b1777 4px); }
    .star { position: absolute; color: var(--cyan); text-shadow: 0 0 9px var(--cyan); font-size: 12px; }
    .star-one { top: 19%; left: 15%; } .star-two { top: 30%; right: 17%; color: var(--pink); }
    .planet { width: 94px; height: 94px; position: absolute; top: 28%; left: calc(50% - 47px); border-radius: 50%; background: linear-gradient(135deg, var(--pink), #7a56eb 72%); box-shadow: 0 0 30px #ff4fc888; }
    .orbit { width: 155px; height: 45px; position: absolute; top: 38%; left: calc(50% - 77px); border: 2px solid var(--cyan); border-radius: 50%; transform: rotate(-21deg); }
    .screen-title { position: absolute; bottom: 12%; color: var(--yellow); font: 700 16px var(--mono-font); letter-spacing: .13em; text-align: center; }
    .screen-title small { display: block; margin-top: 9px; color: var(--cyan); font-size: 7px; }
    .machine-controls { height: 28%; position: relative; display: flex; align-items: center; justify-content: center; gap: 30px; }
    .joystick { width: 23px; height: 23px; position: relative; margin-top: 14px; border-radius: 50%; background: var(--pink); }
    .joystick::before { content: ''; width: 9px; height: 38px; position: absolute; left: 7px; bottom: 16px; background: #b8bad5; transform: rotate(11deg); }
    .joystick::after { content: ''; width: 44px; height: 9px; position: absolute; left: -11px; bottom: -6px; border-radius: 50%; background: #373a5a; }
    .arcade-buttons { display: flex; gap: 10px; margin-top: 12px; transform: rotate(-12deg); }
    .arcade-buttons i { width: 17px; height: 17px; border-radius: 50%; background: var(--cyan); }
    .arcade-buttons i:last-child { background: var(--yellow); }
    .machine-sticker { position: absolute; bottom: 9px; left: 15px; color: #8287a8; font: 7px var(--mono-font); }
    .insert { position: absolute; right: -14px; bottom: 39px; padding: 8px 11px; color: var(--background); background: var(--pink); font: 9px var(--mono-font); transform: rotate(-3deg); }
    .arcade-label { position: absolute; right: 11px; bottom: -2px; color: var(--muted-text); font: 9px var(--mono-font); text-transform: uppercase; }
    .float-pixel { position: absolute; top: 19px; right: 19px; color: var(--pink); font-size: 22px; animation: blink 2s step-end infinite; }
    @keyframes blink { 50% { opacity: .3; } }

    /* Moving message strip. Edit the repeated phrases in the HTML if desired. */
    .ticker { overflow: hidden; white-space: nowrap; border-top: 1px solid #454966; border-bottom: 1px solid #454966; background: #111427; }
    .ticker-inner { display: flex; align-items: center; width: max-content; padding: 13px 0; color: #c7cbe1; font: 10px var(--mono-font); letter-spacing: .14em; text-transform: uppercase; animation: marquee 48s linear infinite; }
    .ticker-group { display: flex; flex: none; align-items: center; line-height: 1; }
    .ticker span { display: inline-flex; align-items: center; justify-content: center; padding: 0 12px; line-height: 1; text-align: center; }
    .ticker b { display: inline-block; padding: 0 12px; color: var(--pink); line-height: 1; }
    @keyframes marquee { to { transform: translateX(-50%); } }

    /* Shared section styles and project cards. */
    section { padding: 78px 0; }
    .section-head { display: flex; justify-content: space-between; align-items: end; margin-bottom: 29px; }
    .kicker { color: var(--pink); font: 10px var(--mono-font); letter-spacing: .16em; text-transform: uppercase; }
    h2 { margin: 9px 0 0; font-size: clamp(34px, 4.5vw, 50px); line-height: 1.05; letter-spacing: -.06em; }
    .section-note { max-width: 280px; color: var(--muted-text); font-size: 13px; line-height: 1.6; }
    .games { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
    .game-card { position: relative; display: flex; flex-direction: column; border: 1px solid #3a3e5e; background: var(--panel); transition: transform .2s, border-color .2s, box-shadow .2s; }
    .game-card::before { content: ''; width: 42px; height: 2px; position: absolute; top: -1px; left: -1px; background: var(--cyan); }
    .game-card:hover { transform: translateY(-5px); border-color: #70759b; box-shadow: 0 8px 28px #0008; }
    .game-image { height: 190px; position: relative; overflow: hidden; display: grid; grid-template-columns: 1fr; place-items: center; border-bottom: 1px solid #3a3e5e; }
    .game-image .label { position: absolute; z-index: 2; top: 12px; left: 12px; padding: 6px 8px; border: 1px solid #ffffff44; background: #090b17cc; color: var(--cyan); font: 8px var(--mono-font); text-transform: uppercase; }
    .game-image .emoji { position: relative; z-index: 1; font-size: 75px; transition: transform .25s; }
    .game-card:hover .emoji { transform: scale(1.1) rotate(-5deg); }
    .forest { background: radial-gradient(ellipse at 50% 100%, #315e58, #141a30 72%); }
    .night { background: radial-gradient(ellipse at 62% 45%, #342362, #111427 70%); }
    .sunset { background: radial-gradient(ellipse at 50% 100%, #743456, #111427 71%); }
    .games .game-card:nth-child(1) .game-image { background: radial-gradient(ellipse at center, #ffd84a55 0%, #ffd84a22 28%, transparent 60%), #141629; }
    .games .game-card:nth-child(2) .game-image { background: radial-gradient(ellipse at center, #62f58a55 0%, #62f58a22 28%, transparent 60%), #141629; }
    .games .game-card:nth-child(3) .game-image { background: radial-gradient(ellipse at center, #a36cff66 0%, #a36cff22 28%, transparent 60%), #141629; }
    .games .game-card:nth-child(1) .emoji { filter: drop-shadow(0 0 18px #ffd84a); }
    .games .game-card:nth-child(2) .emoji { filter: drop-shadow(0 0 18px #62f58a); }
    .games .game-card:nth-child(3) .emoji { filter: drop-shadow(0 0 18px #a36cff); }
    .card-body { display: flex; flex: 1; flex-direction: column; padding: 17px; }
    .card-title-row { display: flex; justify-content: space-between; align-items: center; gap: 9px; }
    .card-title-row h3 { margin: 0; font-size: 18px; }
    .game-open { padding: 0; border: 0; background: none; color: var(--text); font: inherit; text-align: left; cursor: pointer; }
    .arrow { color: var(--cyan); font-size: 19px; text-decoration: none; }
    .card-body p { margin: 9px 0 15px; color: var(--muted-text); font-size: 12px; line-height: 1.6; }
    .tags { display: flex; gap: 6px; flex-wrap: wrap; margin-top: auto; padding-top: 2px; }
    .tag { padding: 5px 7px; border: 1px solid #393d5c; color: #b0b5d0; font: 8px var(--mono-font); text-transform: uppercase; }

    /* About me and how I make games. */
    .about { border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); background: #111427; }
    .about-grid { display: grid; grid-template-columns: .8fr 1.2fr; gap: 65px; align-items: center; }
    .about-stamp { width: 210px; height: 210px; position: relative; display: grid; place-items: center; margin: auto; border: 1px solid var(--pink); background: #111427; color: var(--pink); transform: rotate(-5deg); }
    .about-stamp::before { content: ''; position: absolute; inset: 9px; border: 1px dashed #ff4fc877; }
    .stamp-inner { font: 9px var(--mono-font); line-height: 2; letter-spacing: .16em; text-align: center; }
    .stamp-inner strong { display: block; color: var(--cyan); font: 700 56px var(--main-font); }
    .about-copy p { max-width: 580px; color: #aeb2cc; font-size: 14px; line-height: 1.8; }
    .about-copy p strong { color: white; }
    .tiny-facts { display: flex; gap: 24px; margin-top: 25px; flex-wrap: wrap; }
    .fact { color: var(--muted-text); font: 9px var(--mono-font); text-transform: uppercase; }
    .fact b { display: block; margin-bottom: 5px; color: var(--cyan); }
    .process { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 31px; }
    .process-card { min-height: 142px; padding: 18px; border: 1px solid #353a57; background: #101326; }
    .process-card .num { color: var(--pink); font: 9px var(--mono-font); }
    .process-card h3 { margin: 11px 0 7px; font-size: 17px; }
    .process-card p { margin: 0; color: var(--muted-text); font-size: 12px; line-height: 1.65; }

    /* Contact card and footer. */
    .contact { padding: 72px 0 86px; }
    .contact-box { display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: 42px; border: 1px solid var(--cyan); background: #111427; }
    .contact-box h2 { font-size: clamp(32px, 4vw, 47px); }
    .contact-box p { color: var(--muted-text); font-size: 13px; }
    .contact-box .button { white-space: nowrap; }
    .footer { display: flex; justify-content: space-between; align-items: center; padding: 20px 0 25px; border-top: 1px solid var(--line); color: var(--muted-text); font: 9px var(--mono-font); }
    .footer-links { display: flex; gap: 18px; }
    .footer a { text-decoration: none; }
    .footer a:hover { color: var(--cyan); }

    /* Pixel theme overrides: square corners, hard shadows, and chunky borders. */
    :root { --panel: #111427; }
    .ticker { background: rgb(17 20 39 / 88%); }
    .about { background: rgb(17 20 39 / 86%); }
    .game-card, .process-card, .contact-box { background-color: rgb(17 20 39 / 88%); }
    body { font-size: 11px; line-height: 1.9; }
    h1, h2, h3, .brand, .nav, .button, .text-link, .kicker, .eyebrow,
    .ticker-inner, .tag, .game-image .label, .screen-title, .machine-sticker,
    .insert, .arcade-label, .stamp-inner, .fact, .process-card .num, .modal-meta,
    .footer { font-family: 'Press Start 2P', 'DM Mono', monospace; }
    h1 { font-size: clamp(31px, 5.1vw, 58px); line-height: 1.55; letter-spacing: 0; }
    h2 { font-size: clamp(20px, 3.3vw, 34px); line-height: 1.6; letter-spacing: 0; }
    h3 { font-size: 14px; line-height: 1.8; }
    .hero-copy, .about-copy p, .section-note, .process-card p,
    .contact-box p, .modal-content p { font-size: 11px; line-height: 2; }
    .button, .text-link, .nav, .kicker, .eyebrow, .ticker-inner,
    .game-image .label, .tag, .process-card .num, .fact, .footer { font-size: 8px; }
    .brand { font-size: 10px; }
    .brand-mark, .machine, .screen, .planet, .orbit, .joystick,
    .arcade-buttons i, .about-stamp, .game-card, .process-card,
    .contact-box, dialog, .modal-head, .close, .button, .game-image .label,
    .tag, .insert { border-radius: 0 !important; }
    .brand-mark, .button, .game-card, .game-image, .about-stamp,
    .process-card, .contact-box, dialog, .modal-head, .close, .screen {
      border-width: 3px;
      box-shadow: 5px 5px 0 #03040a;
    }
    .game-card::before { width: 14px; height: 14px; top: -3px; left: -3px; }
    .game-image .emoji { image-rendering: pixelated; text-shadow: 4px 4px 0 #03040a; }
    .planet { background: repeating-linear-gradient(0deg, #b94ec5 0 8px, #8955df 8px 16px, #ff78bb 16px 24px); box-shadow: 6px 6px 0 #03040a; }
    .orbit { border-style: dashed; }
    .machine { transform: none; background: #171a34; box-shadow: 8px 8px 0 #03040a; }
    .machine::before, .machine::after { border-radius: 0; }
    .joystick, .arcade-buttons i { box-shadow: 3px 3px 0 #03040a; }
    .about-stamp { transform: rotate(-3deg); }
    .stamp-inner { font-size: 7px; }
    .stamp-inner strong { font-family: 'Press Start 2P', monospace; font-size: 30px; }
    .nav a[aria-current="location"]::after { width: 7px; height: 7px; }
    .button:hover, .game-card:hover { transform: translate(-2px, -2px); box-shadow: 7px 7px 0 #03040a; }
    .float-pixel { animation: blink 1s steps(2, end) infinite; }

    @media (max-width: 480px) {
      h1 { font-size: 28px; }
      h2 { font-size: 19px; }
      .brand { font-size: 8px; }
      .nav { gap: 8px; }
      .nav a { font-size: 6px; }
      .hero-copy, .about-copy p, .section-note, .process-card p,
      .contact-box p, .modal-content p { font-size: 9px; }
    }

    /* Game detail popup. Its words are in the GAME DETAILS list near the bottom. */
    dialog { width: min(540px, calc(100% - 30px)); padding: 0; border: 1px solid var(--cyan); background: #111427; color: var(--text); }
    dialog::backdrop { background: #050610cc; backdrop-filter: blur(5px); }
    .modal-head { display: flex; justify-content: space-between; align-items: center; padding: 20px 23px; border-bottom: 1px solid var(--line); background: #191d35; }
    .modal-head h3 { margin: 0; font-size: 23px; }
    .close { width: 31px; height: 31px; border: 1px solid #555a7b; background: transparent; color: white; font-size: 18px; cursor: pointer; }
    .modal-content { padding: 23px; }
    .modal-content p { color: var(--muted-text); font-size: 14px; line-height: 1.7; }
    .modal-meta { color: var(--cyan); font: 9px var(--mono-font); text-transform: uppercase; }

    /* Scroll reveal is a small visual effect; reduced-motion settings are respected below. */
    .reveal { opacity: 0; transform: translateY(15px); transition: opacity .6s, transform .6s; }
    .reveal.visible { opacity: 1; transform: translateY(0); }

    /* Small-screen layout. */
    @media (max-width: 760px) {
      .topbar { padding: 16px 20px; }
      .nav { gap: 14px; }
      .hero { grid-template-columns: 1fr; padding: 55px 0 70px; }
      .arcade { min-height: 330px; } .machine { max-width: 365px; }
      .games { grid-template-columns: repeat(2, 1fr); }
      .game-card:last-child { grid-column: span 2; }
      .about-grid { grid-template-columns: 1fr; gap: 35px; }
      .about-stamp { width: 170px; height: 170px; }
      .section-head { align-items: flex-start; flex-direction: column; gap: 12px; }
      .contact-box { align-items: flex-start; flex-direction: column; padding: 30px; }
    }
    @media (max-width: 480px) {
      .wrap { width: min(100% - 30px, 1080px); }
      .topbar { padding: 14px 15px; }
      .brand { font-size: 14px; } .nav a { font-size: 9px; } .hero { padding-top: 43px; }
      h1 { font-size: 58px; } .hero-copy { font-size: 14px; }
      .arcade { min-height: 285px; } .machine { padding: 14px; }
      .games, .process { grid-template-columns: 1fr; }
      .game-card:last-child { grid-column: auto; }
      .footer { align-items: flex-start; flex-direction: column; gap: 12px; }
      .contact { padding: 55px 0; } .contact-box { padding: 24px; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; transition-duration: .01ms !important; }
      .reveal { opacity: 1; transform: none; }
      #space-backdrop { animation: none; }
      #star-motion { display: none; }
    }
  </style>
</head>
<body>
  <!-- Original star image plus canvas-drawn stars and scroll trails. -->
  <div id="space-backdrop" aria-hidden="true"></div>
  <canvas id="star-motion" aria-hidden="true"></canvas>

  <!-- =========================================================
       EDITABLE PAGE CONTENT
       Change the words between the HTML tags. Keep the tags
       (the parts like <p> and </p>) in place.
       ========================================================= -->

  <!-- Header: replace Your Name with your name or developer handle. -->
  <header class="wrap topbar">
    <a class="brand" href="#top" aria-label="Your Name home">
      <span class="brand-mark">✦</span>
      <span>Eren Ayaz</span>
    </a>
    <nav class="nav" aria-label="Main sections">
      <a href="#about">About me</a>
      <a href="#games">Projects</a>
      <a href="#hello">Contact</a>
    </nav>
  </header>

  <main id="top">
    <!-- Intro: change the headline and short introduction. -->
    <div class="wrap hero">
      <div>
        <div class="eyebrow">Game developer and founder of RedScale Games</div>
        <h1>Making the games I wish existed</span></h1>
        <p class="hero-copy">I’m Eren Ayaz, an independent game developer building original games through RedScale Games. Years of playing inspired me; now I’m turning my own ideas into worlds players can explore.</p>
        <div class="actions">
          <a class="text-link" href="#about">A little about me ↓</a>
		  <a class="button" href="#games">▶ &nbsp; See what I’m making</a>
        </div>
      </div>

      <!-- Decorative arcade cabinet, drawn in CSS. No need to edit it. -->
      <div class="arcade" aria-label="Neon arcade cabinet with a glowing planet on screen">
        <div class="machine">
          <div class="screen">
            <span class="star star-one">✦</span>
            <span class="star star-two">✧</span>
            <div class="planet"></div>
            <div class="orbit"></div>
            <div class="screen-title">PLAYER ONE<small>PRESS ANY KEY TO BEGIN</small></div>
          </div>
          <div class="machine-controls">
            <div class="joystick"></div>
            <div class="arcade-buttons"><i></i><i></i></div>
            <div class="machine-sticker">PLAYER 01 · INSERT CURIOSITY</div>
          </div>
          <div class="insert">INSERT COIN</div>
        </div>
        <div class="arcade-label">Fig. 01 — the imagination engine</div>
        <span class="float-pixel">✳</span>
      </div>
    </div>

    <!-- Decorative moving text strip. Edit the phrases or leave them as-is. -->
    <div class="ticker" aria-hidden="true">
      <div class="ticker-inner">
        <div class="ticker-group">
          <b>✳</b><span>THE MEDIEVAL GAMES</span><b>✳</b><span>PERFECT SHOT</span><b>✳</b><span>PROJECT UNDERWORLD</span>
        </div>
        <div class="ticker-group" aria-hidden="true"></div>
      </div>
    </div>

    <!-- About me: write a few sentences about yourself here. -->
    <section id="about" class="about">
      <div class="wrap about-grid">
        <div class="about-stamp reveal"><div class="stamp-inner">INDEPENDENT<br><strong>✳</strong>GAME DEVELOPER<br>EST. 20XX</div></div>
        <div class="about-copy reveal">
          <div class="kicker">A little about me</div>
          <h2>One developer.<br>Many worlds.</h2>
          <p>I love creating games that players can get lost in, and I’m currently working on bringing two original games to life.</p>
		  <p>Games have been a part of my life since I was six, playing and making games is what I’m most passionate about.That's why I’m always happy to connect with fellow developers and people who love games.</p>
          <div class="tiny-facts">
            <div class="fact"><b>MAKING GAMES USING</b>UNREAL ENGINE AND BLENDER</div>
            <div class="fact"><b>BASED IN</b>TORONTO CANADA</div>
            <div class="fact"><b>FAVORITE GENRES</b>MEDIEVAL FANTASY RPGS</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Games: edit each card's title, status, description, and tags. -->
    <section id="games" class="wrap">
      <div class="section-head reveal">
        <div><div class="kicker">What I’m working on</div><h2>Projects</h2></div>
        <p class="section-note">Two games I’m working toward publishing, plus a project for Level Up.</p>
      </div>
      <div class="games">
        <!-- GAME 1: replace the sample title, status, description, and tags. -->
        <article class="game-card reveal">
          <div class="game-image medieval games"><span class="label">In development</span><span class="emoji" aria-hidden="true">🏰</span></div>
          <div class="card-body">
            <div class="card-title-row"><h3><button class="game-open" data-game="game1">The Medieval Games</button></h3><a class="arrow" href="#hello" aria-label="Ask me about Medieval Games">↗</a></div>
            <p>The Medieval Games is a physics-based co-op party game that pairs cute, cozy visuals with a dark and brutal world.</p>
            <div class="tags"><span class="tag">Party</span><span class="tag">PC</span><span class="tag">In development</span></div>
          </div>
        </article>

        <!-- GAME 2: this is the other game you plan to publish. -->
        <article class="game-card reveal">
          <div class="game-image perfect shot"><span class="label">In development</span><span class="emoji" aria-hidden="true">🎱</span></div>
          <div class="card-body">
            <div class="card-title-row"><h3><button class="game-open" data-game="game2">Perfect Shot</button></h3><a class="arrow" href="#hello" aria-label="Ask me about Perfect Shot">↗</a></div>
            <p>Perfect Shot combines the precision of pool with the challenge of golf. Line up each shot, account for the surface, avoid obstacles, and sink the ball.</p>
            <div class="tags"><span class="tag">Casual</span><span class="tag">PC</span><span class="tag">In development</span></div>
          </div>
        </article>

        <!-- GAME 3: an experiment or prototype. Remove this card if you prefer. -->
        <article class="game-card reveal">
          <div class="game-image underworld"><span class="label">Level Up Project</span><span class="emoji" aria-hidden="true">🛕</span></div>
          <div class="card-body">
            <div class="card-title-row"><h3><button class="game-open" data-game="game3">Project Underworld</button></h3><a class="arrow" href="#hello" aria-label="Ask me about Underworld">↗</a></div>
            <p>Project Underworld combines fast-paced movement and satisfying combat in a world caught between life and death, where you can shift between the overworld and underworld.</p>
            <div class="tags"><span class="tag">Action</span><span class="tag">PC</span><span class="tag">In development</span></div>
          </div>
        </article>
      </div>
    </section>

    <!-- Optional process section: customize it or remove the whole section. -->
    <section class="wrap">
      <div class="section-head reveal">
        <div><div class="kicker">Behind the scenes</div><h2>How I make games</h2></div>
        <p class="section-note">A little glimpse at which tools I use to make games.</p>
      </div>
      <div class="process">
        <div class="process-card reveal"><span class="num">ENGINE</span><h3>Unreal Engine</h3><p>I use Unreal Engine mainly when making games. I've been using Unreal Engine for a few years now and I'm pretty experienced with it.</p></div>
		<div class="process-card reveal"><span class="num">ASSETS</span><h3>Blender</h3><p>I use Blender to create game assets, Aseprite and Manabit for pixel art, and Material Maker and Material Painter to create PBR textures.</p></div>
		<div class="process-card reveal"><span class="num">LANGUAGES</span><h3>C++ and Blueprints</h3><p>I’ve built games and projects with both C++ and Blueprints, and I’m comfortable using either to bring an idea to life.</p></div>
      </div>
    </section>

    <!-- Contact: replace the sample email in both the link and visible text. -->
    <section id="hello" class="wrap contact">
      <div class="contact-box">
        <div><div class="kicker">Say hello</div><h2>Have a question<br>or an idea?</h2><p>I’d love to hear from you.</p></div>
        <a class="button" href="mailto:erenayaz2510@gmail.com">✉ &nbsp; erenayaz2510@gmail.com</a>
      </div>
    </section>
  </main>

  <!-- Footer: add your social profile links here if you want. -->
  <footer class="wrap footer">
    <span>© <span id="year"></span> Eren Ayaz · RedScale Games</span>
    <div class="footer-links"><a href="#games">Projects</a><a href="#about">About me</a><a href="#top">Back to top ↑</a></div>
  </footer>

  <!-- The popup opens when visitors click a game title. -->
  <dialog id="game-dialog" aria-labelledby="modal-title">
    <div class="modal-head"><h3 id="modal-title">Game details</h3><button class="close" aria-label="Close dialog">×</button></div>
    <div class="modal-content"><div class="modal-meta" id="modal-meta"></div><p id="modal-description"></p><a class="button" id="modal-link" href="#hello">Contact me about this game ↗</a></div>
  </dialog>

  <script>
    /* ---------------------------------------------------------
       ORIGINAL STAR MOTION
       Draws individual stars, twinkles, and scroll-speed trails.
       --------------------------------------------------------- */
    (() => {
      const canvas = document.querySelector('#star-motion');
      const context = canvas.getContext('2d');
      if (!context) return;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      let width = 0;
      let height = 0;
      let stars = [];
      let animationFrame;
      let previousFrameTime = 0;
      let scrollWarp = 0;
      let lastScrollY = window.scrollY;
      let lastScrollTime = performance.now();
      let lastMotionTime = -Infinity;
      let scrollDirection = -1;

      // Give every star its own position, size, twinkle phase, and speed.
      function makeStar() {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          size: 0.6 + Math.random() * 1.4,
          phase: Math.random() * Math.PI * 2,
          speed: 0.35 + Math.random() * 0.65
        };
      }

      // Resize the canvas for the screen and for high-density displays.
      function resizeCanvas() {
        width = window.innerWidth;
        height = window.innerHeight;
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);

        canvas.width = Math.round(width * pixelRatio);
        canvas.height = Math.round(height * pixelRatio);
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

        const starCount = width < 760 ? 95 : 170;
        stars = Array.from({ length: starCount }, makeStar);
      }

      // Draw the stars and their trails on each animation frame.
      function drawStars(now) {
        animationFrame = undefined;
        if (document.hidden || reducedMotion.matches) {
          previousFrameTime = 0;
          return;
        }

        const elapsed = Math.min(now - (previousFrameTime || now), 40);
        previousFrameTime = now;

        // Fade the warp after scrolling stops.
        if (now - lastMotionTime > 70) {
          scrollWarp *= Math.exp(-elapsed / 180);
        }

        const intensity = scrollWarp;
        const isWarping = intensity > 0.025;
        context.clearRect(0, 0, width, height);

        stars.forEach((star) => {
          // Stars drift gently at rest and move faster while scrolling.
          star.y += scrollDirection * intensity * elapsed * 1.5 * star.speed;
          star.y += elapsed * 0.007 * star.speed;

          // Re-enter the stars from the opposite edge after they leave view.
          if (star.y < -220 || star.y > height + 220) {
            star.x = Math.random() * width;
            star.y = scrollDirection < 0
              ? height + Math.random() * 100
              : -Math.random() * 100;
          }

          const twinkle = 0.45 + 0.25 * Math.sin(now * 0.0006 + star.phase);

          if (intensity > 0.02) {
            const trailLength = 210 * intensity * star.speed;
            const trailEndY = star.y - scrollDirection * trailLength;
            const trail = context.createLinearGradient(star.x, trailEndY, star.x, star.y);

            trail.addColorStop(0, 'rgba(178, 115, 239, 0)');
            trail.addColorStop(0.7, `rgba(202, 151, 255, ${intensity * 0.55})`);
            trail.addColorStop(1, `rgba(255, 241, 255, ${Math.min(0.9, twinkle + intensity * 0.35)})`);

            context.strokeStyle = trail;
            context.lineWidth = star.size * 0.9;
            context.beginPath();
            context.moveTo(star.x, trailEndY);
            context.lineTo(star.x, star.y);
            context.stroke();
          }

          context.fillStyle = `rgba(245, 221, 255, ${twinkle})`;
          context.fillRect(star.x, star.y, star.size, star.size);
        });

        animationFrame = window.requestAnimationFrame(drawStars);
      }

      // Pause when the tab is hidden or the visitor prefers reduced motion.
      function resumeAnimation() {
        if (animationFrame) {
          window.cancelAnimationFrame(animationFrame);
        }
        previousFrameTime = 0;

        if (!document.hidden && !reducedMotion.matches) {
          animationFrame = window.requestAnimationFrame(drawStars);
        } else {
          context.clearRect(0, 0, width, height);
          scrollWarp = 0;
        }
      }

      // Convert scroll speed into a trail intensity and direction.
      window.addEventListener('scroll', () => {
        const now = performance.now();
        const delta = window.scrollY - lastScrollY;
        const distance = Math.abs(delta);
        const elapsed = Math.max(16, now - lastScrollTime);

        lastScrollY = window.scrollY;
        lastScrollTime = now;
        if (reducedMotion.matches || distance < 1) return;

        scrollDirection = delta > 0 ? -1 : 1;
        scrollWarp = Math.min(0.9, Math.max(scrollWarp, distance / elapsed * 0.3));
        lastMotionTime = now;
      }, { passive: true });

      window.addEventListener('resize', resizeCanvas);
      document.addEventListener('visibilitychange', resumeAnimation);
      reducedMotion.addEventListener('change', resumeAnimation);

      resizeCanvas();
      resumeAnimation();
    })();
    /* ---------------------------------------------------------
       GAME POPUP DETAILS
       When you change a game's title above, change its title here
       too. Keep the keys game1, game2, and game3 as they are.
       --------------------------------------------------------- */
    const gameDetails = {
      game1: {
        title: 'The Medieval Games',
        status: 'Party · PC · In development',
        description: 'The Medieval Games is a physics-based co-op party game that pairs cute, cozy visuals with a dark and brutal world.'
      },
      game2: {
        title: 'Perfect Shot',
        status: 'Casual · PC · In development',
        description: 'Perfect Shot combines the precision of pool with the challenge of golf. Line up each shot, account for the surface, avoid obstacles, and sink the ball.'
      },
      game3: {
        title: 'Project Underworld',
        status: 'Action · PC · In development · Level Up Project',
        description: 'Project Underworld combines fast-paced movement and satisfying combat in a world caught between life and death, where you can shift between the overworld and underworld.'
      }
    };

    /* The code below runs the popup and small visual effects. You do not need to edit it. */
    const dialog = document.querySelector('#game-dialog');
    const modalTitle = document.querySelector('#modal-title');
    const modalMeta = document.querySelector('#modal-meta');
    const modalDescription = document.querySelector('#modal-description');

    document.querySelectorAll('.game-open').forEach((button) => {
      button.addEventListener('click', () => {
        const game = gameDetails[button.dataset.game];
        modalTitle.textContent = game.title;
        modalMeta.textContent = game.status;
        modalDescription.textContent = game.description;
        dialog.showModal();
      });
    });

    document.querySelector('.close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    // Automatically show the current year in the footer.
    document.querySelector('#year').textContent = new Date().getFullYear();

    // Fill the rolling band to the screen width, then mirror it for a clean loop.
    (() => {
      const ticker = document.querySelector('.ticker');
      const track = ticker.querySelector('.ticker-inner');
      const firstGroup = track.querySelector('.ticker-group');
      const phraseSet = firstGroup.innerHTML;

      function fillTicker() {
        firstGroup.innerHTML = phraseSet;
        while (firstGroup.offsetWidth < ticker.clientWidth + 1) {
          firstGroup.insertAdjacentHTML('beforeend', phraseSet);
        }

        const repeatedGroup = track.querySelector('.ticker-group[aria-hidden="true"]');
        repeatedGroup.innerHTML = firstGroup.innerHTML;
        track.style.animation = 'none';
        track.offsetHeight;
        track.style.animation = '';
      }

      fillTicker();
      window.addEventListener('resize', fillTicker);
    })();

    // Fade sections in as they enter the screen.
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));

    // Highlight the nav item for the section nearest the top of the screen.
    const navigationLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
    // Keep scroll tracking in page order, even if the links are arranged differently.
    const navigationSections = navigationLinks
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean)
      .sort((first, second) =>
        first.getBoundingClientRect().top - second.getBoundingClientRect().top
      );
    const topbar = document.querySelector('.topbar');
    let navigationFrame;

    function updateActiveNavigation() {
      navigationFrame = undefined;

      // Look just below the sticky bar and use the last section that has passed it.
      const activeLine = window.scrollY + topbar.offsetHeight + window.innerHeight * 0.25;
      let activeSection = document.querySelector('#about');

      navigationSections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        if (sectionTop <= activeLine) activeSection = section;
      });

      // The last section may be too short to reach the marker line before the page ends.
      const isAtPageBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      if (isAtPageBottom) activeSection = navigationSections[navigationSections.length - 1];

      navigationLinks.forEach((link) => {
        if (link.getAttribute('href') === `#${activeSection.id}`) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    // Use requestAnimationFrame so the indicator follows smooth scrolling cleanly.
    window.addEventListener('scroll', () => {
      if (navigationFrame) return;
      navigationFrame = window.requestAnimationFrame(updateActiveNavigation);
    }, { passive: true });
    window.addEventListener('resize', updateActiveNavigation);
    window.addEventListener('hashchange', updateActiveNavigation);
    updateActiveNavigation();
  </script>
</body>
</html>
