# ❄️ Snowy Olaf Scene (p5.js & Matter.js)

An interactive snowy scene built with JavaScript, **p5.js**, **p5.play**, **p5.sound**, and **Matter.js**, featuring Olaf, a snowy backdrop, title graphic, snowflake trail rendering, and background music.

🔗 **[View the Live Demo](https://anushreya-satish.github.io/Snowfall/)**

## ✨ Scene Elements
* **Background & Audio:** Loads `snowy.jpg` for the scene backdrop and plays *Some things never change.mp3* using `p5.sound`.
* **Sprites:** Displays Olaf (`snowman.png`) and a caption graphic (`snowyText.png`) on a `1536x719` canvas.
* **Snowflake Physics & Trail:** Uses a `snowflake` class with Matter.js (`Bodies.circle` and `World.add`) and records position history in `trajectory` to draw snowflake images.

## 💡 What I Practiced
* Combining p5.js sprites (`createSprite`, `addImage`), sound (`loadSound`), and a Matter.js physics world (`Engine.create()`, `World.add()`).
* Preloading visual and audio assets in `preload()` and rendering them in `draw()`.
* Tracking sprite/body positions over time in an array (`trajectory`).
