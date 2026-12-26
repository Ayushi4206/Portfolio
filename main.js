import '@fontsource-variable/newsreader';
import '@fontsource-variable/newsreader/wght-italic.css';
import '@fontsource-variable/inter-tight';
import '@fontsource/space-mono';
import '@fontsource/mrs-saint-delafield';
import './style.css';
import * as T from 'three';
import gsap from 'gsap';
import {ScrollTrigger as ST} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
gsap.registerPlugin(ST);

// Helpers and settings: $ = find one element, all = find many, still = visitor prefers reduced motion
const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)], still = matchMedia('(prefers-reduced-motion:reduce)').matches, small = innerWidth<760;

// Smooth scrolling (Lenis), connected to GSAP ScrollTrigger
const lenis = new Lenis({smoothWheel:!still, lerp:.12});
lenis.on('scroll', ST.update);
gsap.ticker.add(t => lenis.raf(t*1000));
gsap.ticker.lagSmoothing(0);

// HERO: Three.js ring of video screens behind the portrait
const r = new T.WebGLRenderer({canvas:$('canvas'), antialias:true, alpha:true}), scene = new T.Scene(), cam = new T.PerspectiveCamera(55, 1, .1, 100), ring = new T.Group();
cam.position.z = 5;
scene.add(ring);
r.setPixelRatio(Math.min(devicePixelRatio, 1.25));
const vids = [1, 2, 3].map(i => Object.assign(document.createElement('video'), {src:`/m/${i}s.mp4`, muted:true, loop:true, playsInline:true, defaultPlaybackRate:1.35, playbackRate:1.35}));
const tex = vids.map(v => {
  const t = new T.VideoTexture(v);
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = T.RepeatWrapping;
  t.repeat.x = -1;
  return t
});
for(let i = 0;i<8;i++){
  const m = new T.Mesh(new T.CylinderGeometry(9, 9, 3.4, 24, 1, true, -.36, .72), new T.MeshBasicMaterial({map:tex[i%3], side:T.BackSide, color:0xd0d0d0}));
  m.rotation.y = i*Math.PI/4;
  ring.add(m)
}
const size = () => {
  r.setSize(innerWidth, $('#hero').clientHeight, false);
  cam.aspect = innerWidth/$('#hero').clientHeight;
  cam.updateProjectionMatrix()
};
size();
addEventListener('resize', size);

// Draw loop and play/pause (the ring stops when the hero is off screen)
const draw = () => {
  ring.rotation.y+=.0015;
  r.render(scene, cam)
};
const play = on => {
  gsap.ticker.remove(draw);
  vids.forEach(v => on?v.play().catch(() => {}):v.pause());
  if(on&&!still)gsap.ticker.add(draw)
};
play(!still);
if(still)r.render(scene, cam);

// PAGE ANIMATIONS (skipped when reduced motion is on): hero intro, hero sinking, and the WHY door timeline
let door;
if(!still){
  gsap.from('body', {opacity:0});
  gsap.from('h1 em', {yPercent:110, stagger:.12, duration:1, ease:'power3.out'});
  gsap.from('.intro .pill,blockquote', {y:30, opacity:0, delay:.5});
  ST.create({trigger:'#why', start:'top top', onEnter:() => play(false), onLeaveBack:() => play(true)});
  gsap.to('#hero', {scale:.94, opacity:.35, ease:'none', scrollTrigger:{trigger:'#why', start:'top bottom', end:'top top', scrub:true}});
  const i = small?14:34, full = 'inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)', arch = `inset(18% ${i}% 14% ${i}% round ${50-i}vw ${50-i}vw 0vw 0vw)`;
  const tl = gsap.timeline({scrollTrigger:{trigger:'.stage', start:'top top', end:'+=300%', pin:true, scrub:true}});
  door = tl.scrollTrigger;
  tl.fromTo('.panel', {clipPath:full}, {clipPath:arch, duration:1})
  .to('.inside,.door-stats', {opacity:1, duration:.4});
  all('[data-target]').forEach(e => {
    const o = {v:0}, n = +e.dataset.target;
    tl.to(o, {v:n, duration:.8, onUpdate:() => e.textContent = o.v.toFixed(n%1?2:0)+(e.dataset.suffix||'')}, 1.2)
  });
  tl.from('.door-stats p', {scale:.9, duration:.6}, 1.2)
  .to('.inside,.door-stats,.hint,.ghost', {opacity:0, duration:.3}, 2.6)
  .set('.door', {visibility:'visible'}, 2.9)
  .set('.about', {visibility:'visible', clipPath:arch}, 2.9)
  .set('.panel', {autoAlpha:0}, 2.9)
  .to('.door span', {rotateY:k => k?105:-105, '--dk':.65, duration:1}, 3)
  .to('.about', {clipPath:full, duration:1}, 3.8)
  .to('.door', {opacity:0, duration:.3}, 3.9)
  .to('.about', {clipPath:arch, duration:.8}, 5.8)
  .to('.door', {opacity:1, duration:.2}, 6.4)
  .to('.door span', {rotateY:0, '--dk':0, duration:.8}, 6.6)
  .set('.about', {visibility:'hidden'}, 7.4)
  .to('.door', {opacity:.15, duration:.5}, 7.4);
}

// Menu links: data-go="section id" jumps to that section
all('[data-go]').forEach(a => a.onclick = () => {
  const g = a.dataset.go;
  lenis.scrollTo(g==='hero'?0:g==='about'?(door?door.start+(door.end-door.start)*.65:'.about'):'#'+g, {duration:1.6})
});

// Copy-email button
$('#mail').onclick = async() => {
  try{
    await navigator.clipboard.writeText('ag02042006@gmail.com');
    $('output').textContent = 'Email copied'
  }catch{
    $('output').textContent = 'Select the address to copy it'
  }
};

// Live clock in the footer
const tick = () => $('time').textContent = new Date().toLocaleTimeString();
tick();
setInterval(tick, 1000);
