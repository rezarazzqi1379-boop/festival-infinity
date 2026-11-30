import Reveal from 'reveal.js';
import 'reveal.js/dist/reveal.css';
import 'reveal.js/dist/theme/white.css';
const style=document.createElement('style');style.textContent='.reveal{font-family:Tahoma,sans-serif;color:#203b32}.reveal h1,.reveal h2{font-family:inherit;text-transform:none;color:#203b32}.reveal .slides{text-align:right}';document.head.append(style);
const deck=new Reveal({rtl:true,hash:true,controls:true,progress:true,transition:matchMedia('(prefers-reduced-motion: reduce)').matches?'none':'slide'});deck.initialize();
