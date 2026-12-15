4 SEASONS — SCROLL HERO FRAME SEQUENCE
======================================

frames-60fps/ folder me video ke frame-by-frame images hai:
frame_0001.jpg ... frame_0596.jpg  (10 second, 60 FPS, 1280x720)
Source video 24 FPS tha, isliye beech ke frames motion-interpolation se banaye gaye hai
taaki scroll par movement ekdam smooth lage, jhatka na mare.

WEBSITE ME KAISE LAGEGA (Antigravity ko ye samjhao)
---------------------------------------------------
1. Hero section ko 400vh lamba rakho, andar ek sticky (position: sticky; top: 0)
   full-screen canvas rakho. Page scroll hoga lekin hero screen par chipka rahega.
2. Saare frames preload karo (pehle 30 turant, baaki background me), phir scroll
   progress (0 se 1) ko frame number se map karo:
   frameIndex = Math.round(progress * (totalFrames - 1))
   Aur wo frame canvas par draw karo. Scroll neeche = camera hall ke andar jayega,
   scroll upar = camera bahar aayega. Video play nahi hoga, scroll hi video chalega.
3. requestAnimationFrame + lerp (smoothing 0.08) use karo taaki frame change
   butter-smooth lage, seedha jump na kare.
4. Canvas par image ko cover-fit karo (aspect ratio maintain, centre crop sirf
   edges se). Mobile par bhi yahi frames chalenge kyunki ye 16:9 hai —
   canvas height 100svh rakho.
5. Text overlay: shuru me "4 SEASONS / BANQUET HALL" bada heading, jaise-jaise
   camera andar jaye heading fade-out ho, aur last frames par
   "Where Patna Celebrates" + Call button fade-in ho.
6. Performance: frames ko WebP me convert karke use karo (quality 75),
   total size kam ho jayega aur loading fast hogi. JPG originals backup ke liye hai.
   Agar loading slow lage to har dusra frame (300 frames) use kar sakte ho,
   smoothness me zyada farak nahi padega.

ANTIGRAVITY PROMPT (copy-paste)
-------------------------------
"Hero section me scroll-driven frame sequence lagao. Mai frames-60fps folder de raha hu
jisme frame_0001.jpg se frame_0596.jpg tak 596 images hai (1280x720).
Hero 400vh lamba ho, andar sticky full-screen canvas. Scroll progress se frame number
map karo, lerp smoothing ke saath canvas par draw karo — page scroll nahi hona chahiye
hero ke andar, sirf camera aage badhna chahiye jaise video chal raha ho.
Frames preload karo, WebP me convert karke size optimize karo.
Shuru me '4 SEASONS BANQUET HALL' heading, end me 'Where Patna Celebrates' + Call button
(062992 25445). Mobile 390px aur desktop 1440px dono par smooth chalna chahiye,
koi jhatka nahi."
