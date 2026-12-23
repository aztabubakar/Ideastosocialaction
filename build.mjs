// Writes the pages in site/ from the content below. Run: node build.mjs
// No packages to install. Edit the text here, not in site/*.html.
import { writeFileSync } from 'node:fs';
import { icon, logo, scene } from './blocks.mjs';

const SITE = 'https://ideastosocialaction.org'; // the address the site is published at
const EMAIL = 'hello@ideastosocialaction.org';
const PHONE = '+1 (778) 903 8825';
const DONATE = 'https://www.paypal.com/donate/?hosted_button_id=KS36KUH2NLH8W';
const mail = subject => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

const pages = [['work.html', 'Our work'], ['about.html', 'About'], ['join.html', 'Get involved']];

const projects = [
  { id: 'briquettes', img: 'briquettes', w: 1600, h: 936, sizes: [800, 1600], year: '2020',
    name: 'Cleaner fuel for cooking', short: 'Briquettes made from biomass, in place of firewood.',
    text: 'With partner NGOs, we made biomass briquettes and distributed them to food processors as a clean alternative to firewood. Less wood burned, lower emissions.',
    goals: 'Clean energy, responsible production, climate action', sdg: '7, 12, 13',
    alt: 'Five team members in overalls and safety glasses holding biomass briquettes beside a hand press' },
  { id: 'trees', img: 'trees', w: 1600, h: 1234, sizes: [800, 1600], year: '2020',
    name: 'MyTree&amp;I', short: 'Plant a tree. Then look after it.',
    text: 'A community campaign that asks people to plant a tree and nurture it. It restores local green space and builds a habit of stewardship.',
    goals: 'Climate action, life on land, partnerships', sdg: '13, 15, 17',
    alt: 'Three volunteers holding climate signs behind newly planted saplings' },
  { id: 'lamps', img: 'lamp', w: 672, h: 454, sizes: [672], year: '2021',
    name: 'One child, one solar lamp', short: 'Safe light to study by after dark.',
    text: 'One Nigerian Child, One Solar Reading Lamp gave solar lamps to schoolchildren in rural communities without electricity, so they can keep reading once the sun goes down.',
    goals: 'Quality education, clean energy, reduced inequalities', sdg: '4, 7, 10',
    alt: 'Close-up of a solar reading lamp passing from one pair of hands to another' },
  { id: 'shoreline', img: 'shoreline', w: 600, h: 464, sizes: [600], year: '2023',
    name: 'Shoreline cleanups', short: 'Clearing waste before it reaches the sea.',
    text: 'We join shoreline cleanups to remove plastic waste, protect coastal wildlife and help more people understand what ends up in the water.',
    goals: 'Clean water, life below water, life on land', sdg: '6, 14, 15',
    alt: 'A volunteer standing on a shoreline rock, arms wide, with a litter picker and bucket' },
  { id: 'schools', img: 'schools', w: 648, h: 489, sizes: [648], year: '2019',
    name: 'Climate clubs in schools', short: 'Where our story began.',
    text: 'Project Green 101 brought climate lessons to a primary school in Rivers State, Nigeria. We planted a tree in the grounds, and two teachers took on a new climate change club.',
    goals: 'Quality education, climate action, life on land', sdg: '4, 13, 15',
    alt: 'A team member speaking into a microphone in front of a classroom blackboard' },
];

// Timeline on the home page. Add a line to add an entry: when, icon (see blocks.mjs), title, one sentence.
const engagements = [
  ['2021', 'lamps', 'Solar lamps for pupils', 'Reading lamps for children in rural Rivers State, Nigeria.'],
  ['2021', 'briquettes', 'Clean cooking for women', 'Training in cleaner fuels and small enterprise.'],
  ['2023', 'shoreline', 'Shoreline cleanup', 'Volunteers clear plastic waste, as we align our work with the UN Goals.'],
  ['2025', 'ideas', 'A new name', 'Sustainable Builders Initiative becomes iDEAS, with a wider mission.'],
];

const img = (p, sizes, eager) => `<img src="images/${p.img}-${p.sizes.at(-1)}.webp"${p.sizes[1] ? ` srcset="${p.sizes.map(s => `images/${p.img}-${s}.webp ${s}w`).join(', ')}" sizes="${sizes}"` : ''} width="${p.w}" height="${p.h}" alt="${p.alt}"${eager ? '' : ' loading="lazy"'}>`;

// A button or link whose dot turns into the logo's triangle on hover.
const go = (cls, url, text) => `<a class="${cls}" href="${url}">${text}<i></i></a>`;

const nav = here => pages.map(([u, t]) => `<a href="${u}"${u === here ? ' aria-current="page"' : ''}>${t}</a>`).join('')
  + go('btn', DONATE, 'Donate');

const page = (file, title, desc, body) => writeFileSync(new URL(`site/${file}`, import.meta.url), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:image" content="${SITE}/images/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="favicon.png">
<link rel="stylesheet" href="style.css">
<script src="motion.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap">
<a class="home" href="index.html">${logo(file === 'index.html' ? 'hello' : '', 'iDEAS home')}</a>
<nav class="bar" aria-label="Main">${nav(file)}</nav>
<details><summary><span>Menu</span></summary><nav aria-label="Menu">${nav(file)}</nav></details>
</div></header>
<main id="main">
${body}
</main>
<footer><div class="wrap">
<div class="foot">
<div><b>iDEAS</b>Initiative for Development<br>Empowerment &amp; Social Action</div>
<div><b>Vancouver</b>777 Hornby Street, Suite 600<br>Vancouver, BC, Canada</div>
<div><b>Abuja</b>Phase 1, Federal Housing<br>Lugbe, Abuja, Nigeria</div>
<nav aria-label="Footer">${pages.map(([u, t]) => `<a href="${u}">${t}</a>`).join('')}<a href="${DONATE}">Donate</a></nav>
</div>
<div class="end"><a href="mailto:${EMAIL}">${EMAIL}</a><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a></div>
<div class="sign">${logo('')}</div>
</div></footer>
</body>
</html>
`);

const ask = `<section class="band ask"><div class="wrap">
<h2>Be part of what comes next.</h2>
<p class="lead">Give your time, your skills or your support.</p>
<div class="acts">${go('btn', DONATE, 'Donate')}${go('more', 'join.html', 'Get involved')}</div>
</div></section>`;

page('index.html', 'iDEAS | Sustainable solutions, lasting impact',
  'iDEAS is a non-profit working with communities on clean energy, climate action and education.', `
<section class="hero">
<div class="wrap">
<h1>Sustainable solutions. Lasting impact.</h1>
<p class="lead">We work with communities on clean energy, climate action and education.</p>
<div class="acts">${go('btn', 'work.html', 'See our work')}${go('more', 'join.html', 'Get involved')}</div>
</div>
<figure><img src="images/hero-1600.webp" srcset="images/hero-900.webp 900w, images/hero-1600.webp 1600w, images/hero-2400.webp 2400w" sizes="(min-width:1520px) 1480px, 100vw" width="2400" height="1296" fetchpriority="high" alt="Seven volunteers holding climate action signs behind a newly planted tree"></figure>
</section>
<section class="band"><div class="wrap">
<p class="say">Change lasts when communities own it.</p>
<p class="lead">So we share knowledge, build skills and leave behind things people can run themselves, long after we have gone.</p>
</div></section>
<section><div class="wrap">
<h2>Ideas, put to work.</h2>
<div class="stage">${scene}<button class="btn" id="flip" type="button" hidden><span>Back to letters</span><i></i></button></div>
<div class="tiles">
${projects.map((p, i) => `<a class="tile${i ? '' : ' wide'}" href="work.html#${p.id}"><div>${icon(p.id)}<h3>${p.name}</h3><p>${p.short}</p></div>${img(p, i ? '(min-width:860px) 580px, 100vw' : '(min-width:860px) 690px, 100vw')}</a>`).join('\n')}
</div>
</div></section>
<section class="band"><div class="wrap">
<h2>Our engagement since 2021.</h2>
<ol class="path">${engagements.map(([y, i, h, t]) => `<li>${icon(i)}<b>${y}</b><h3>${h}</h3><p>${t}</p></li>`).join('')}</ol>
${go('more', 'about.html#story', 'See the full story')}
</div></section>
<section class="band dark"><div class="wrap">
<h2>How we make change.</h2>
<div class="three">
<div>${icon('research')}<h3>Research</h3><p>We start with evidence, and with what a community tells us it needs.</p></div>
<div>${icon('action')}<h3>Action</h3><p>We run practical projects, side by side with local people and partners.</p></div>
<div>${icon('advocacy')}<h3>Advocacy</h3><p>We speak up for climate action and for fair, sustainable policy.</p></div>
</div>
</div></section>
${ask}`);

page('work.html', 'Our work | iDEAS', 'Clean cooking fuel, tree planting, solar lamps, shoreline cleanups and climate clubs in schools.', `
<section class="top"><div class="wrap"><h1>Small actions, real change.</h1>
<p class="lead">Five projects, each tied to the UN Sustainable Development Goals.</p></div></section>
<section><div class="wrap">
${projects.map((p, i) => `<article class="job" id="${p.id}">${img(p, '(min-width:860px) 640px, 100vw', !i)}<div>${icon(p.id)}<p class="small">${p.year}</p><h2>${p.name}</h2><p>${p.text}</p><p class="goals">${p.goals}<br>UN Goals ${p.sdg}</p></div></article>`).join('\n')}
</div></section>
${ask}`);

const years = [
  ['2019', 'schools', 'We begin as Sustainable Builders Initiative, teaching climate change in a Rivers State school.'],
  ['2020', 'trees', 'We plant trees with volunteers and start making clean cooking briquettes.'],
  ['2021', 'lamps', 'Solar reading lamps reach schoolchildren in rural communities.'],
  ['2023', 'shoreline', 'We take part in shoreline cleanups and align our programmes with the UN Goals.'],
  ['2025', 'ideas', 'We become iDEAS, with a wider mission.'],
];
const people = [
  ['dominica', 'Dr. Dominica Una', 'Chairperson'],
  ['ekom', 'Ekom Peter', 'Director of Programs'],
  ['adorable', 'Baribor Adorable', 'Director of Monitoring, Evaluation &amp; Learning'],
  ['brown', 'Nnamno Brown', 'Research &amp; Impact Director'],
];
page('about.html', 'About | iDEAS', 'iDEAS is a non-profit founded in 2019 to advance sustainable development with communities.', `
<section class="top"><div class="wrap"><h1>People first. Planet always.</h1>
<p class="lead">iDEAS is the Initiative for Development Empowerment &amp; Social Action, a non-profit founded in 2019.</p></div></section>
<div class="wrap photo"><img src="images/team-1600.webp" srcset="images/team-800.webp 800w, images/team-1600.webp 1600w" sizes="(min-width:1220px) 1180px, 100vw" width="1600" height="960" alt="Six smiling volunteers on a lawn holding climate action signs"></div>
<section class="band"><div class="wrap pair">
<div><h2>Mission</h2><p>To drive sustainable development through research, community projects and advocacy, for a just and resilient future.</p></div>
<div><h2>Vision</h2><p>A world where communities thrive, with access to education, clean energy, safe cities and inclusion.</p></div>
</div></section>
<section id="story"><div class="wrap"><h2>Our story so far.</h2>
<ol class="years">${years.map(([y, i, t]) => `<li><b>${y}</b><span>${t}</span>${icon(i)}</li>`).join('')}</ol></div></section>
<section class="band"><div class="wrap"><h2>Who leads iDEAS.</h2>
<div class="people">${people.map(([f, n, r]) => `<div><img src="images/${f}.webp" width="320" height="320" alt="" loading="lazy"><h3>${n}</h3><p>${r}</p></div>`).join('')}</div></div></section>`);

page('join.html', 'Get involved | iDEAS', 'Volunteer, partner with us or donate. Contact iDEAS in Vancouver and Abuja.', `
<section class="top"><div class="wrap"><h1>Turn concern into action.</h1>
<p class="lead">There is a place for you here, whether you have an hour, a skill or an organisation behind you.</p></div></section>
<section class="light"><div class="wrap three" style="margin-top:0">
<div>${icon('volunteer')}<h3>Volunteer</h3><p>Help in the field, or from home with research, writing and design.</p>${go('more', mail('Volunteering with iDEAS'), 'Offer your time')}</div>
<div>${icon('partner')}<h3>Partner</h3><p>Businesses, universities and NGOs: let us build something together.</p>${go('more', mail('Partnering with iDEAS'), 'Start a conversation')}</div>
<div>${icon('donate')}<h3>Donate</h3><p>Fund the next project. Payments are handled by PayPal.</p>${go('more', DONATE, 'Give with PayPal')}</div>
</div></section>
<section class="band" id="contact"><div class="wrap">
<h2>Say hello.</h2>
<p style="margin-top:28px"><a class="mail" href="mailto:${EMAIL}">${EMAIL}</a></p>
<div class="pair" style="margin-top:clamp(40px,6vw,72px)">
<div><h3>Vancouver</h3><p>777 Hornby Street, Suite 600<br>Vancouver, BC, Canada<br><a href="tel:${PHONE.replace(/[^+\d]/g, '')}">${PHONE}</a></p></div>
<div><h3>Abuja</h3><p>Phase 1, Federal Housing<br>Lugbe, Abuja, Nigeria</p></div>
</div></div></section>`);

const legal = (title, items) => `<section class="top"><div class="wrap"><div class="legal"><h1>${title}</h1>${items.map(([h, b]) => `<h2>${h}</h2>${b}`).join('\n')}</div></div></section>`;

page('privacy.html', 'Privacy | iDEAS', 'How iDEAS handles your information.', legal('Privacy', [
  ['What we collect', '<p>This website has no forms, accounts, advertising or analytics, and sets no cookies of its own. If you email or call us, we receive the details you choose to share. Our web host may keep standard server logs, such as your IP address, browser and the pages you visit.</p>'],
  ['How we use it', '<p>We use your details to reply to you and to manage volunteering, partnerships and donations.</p>'],
  ['Who sees it', '<p>We do not sell your information. We share it only with services that help us operate, such as our email and web hosting providers, and they must keep it confidential. Donations are made on PayPal, under PayPal’s own privacy policy.</p>'],
  ['Security', '<p>We take reasonable steps to protect your information, but no method of sending or storing data is completely secure.</p>'],
  ['Your rights', `<p>You can ask to see, correct or delete your personal information, or object to how we use it. Email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>`],
]));

page('terms.html', 'Terms | iDEAS', 'Terms for using the iDEAS website.', legal('Terms', [
  ['Using this site', '<p>By using this website you agree to these terms. If you do not agree, please do not use it.</p>'],
  ['Our content', '<p>You may view and download material for personal, non-commercial use. Please do not copy, alter, republish or sell it, or remove copyright notices, without our permission.</p>'],
  ['No warranty', '<p>The site is provided “as is”. It may contain errors, and we do not promise that everything is accurate, complete or current. To the extent the law allows, iDEAS is not liable for loss arising from use of the site.</p>'],
  ['Links', '<p>We are not responsible for other websites we link to. A link is not an endorsement.</p>'],
  ['Changes and law', '<p>We may update these terms at any time. They are governed by the laws of Canada.</p>'],
]));

page('404.html', 'Page not found | iDEAS', 'This page could not be found.', `<section class="top"><div class="wrap">${logo('fallen')}<h1>This page has moved on.</h1><p class="lead">The link may be old, or the address mistyped.</p><div class="acts" style="justify-content:start">${go('btn', 'index.html', 'Go to the home page')}</div></div></section>`);
