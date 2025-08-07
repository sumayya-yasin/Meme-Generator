
# Meme Generator 

Live Demo  [Visit Site](https://nand-react4-autorepo.vercel.app)

![Meme Generator Banner](https://github.com/sumayya-yasin/NAND-React4-Autorepo/blob/main/src/assets/banner.png)



##  About the Project

This project is part of the **Learn React** course by **Scrimba**. It features a Meme Generator built using React. The app integrates with the **imgflip API** to fetch meme images and allows users to generate custom memes by adding top and bottom text to any image.



##  Features

-  Fetches 100 images on the first load from the **imgflip API**
-  Stores the 100 images in memory (array) for reuse
-  Real-time top and bottom text input that reflects instantly on the image
-  "Get a new meme image" button gives a random meme image from the stored images using a `Math.random()` function



##  Screenshots

<p align="center">
  <img src="https://github.com/sumayya-yasin/Meme-Generator/blob/main/src/images/meme-generator.png" alt="Initial Load" width="400"/>
</p>


##  Tech Stack

- React
- JavaScript
- HTML5 + CSS3
- IMGFLIP API (for memes images)



##  How It Works

1. When the app loads, it fetches 100 meme images from the imgflip API.
2. These images are stored in a local array.
3. The user can input **Top Text** and **Bottom Text** using two input fields.
4. As the user types, the text appears **instantly** on the meme image (top and bottom).
5. On clicking the **Get a new meme image** button, a random image is picked from the stored 100 images.



##  Live Site

[🔗 Open Meme Generator](https://meme-generator-one-taupe.vercel.app/)


##  Folder Structure 

```
/src
 ┣ /images         → All static images used in README & UI
 ┣ /components      → React components like MemeCanvas, Inputs
 ┣ App.jsx          → Main App logic including random image & state management
 ┗ index.js         → ReactDOM entry point
```



##  License

MIT License — free to use, modify, and extend with credit.