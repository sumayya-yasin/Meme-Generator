import { useEffect, useState } from "react"
export default function Main() {

    const [memes, setMemes] = useState({
        topText: "One does not simply",
        bottomText: "Walk into Mordor",
        ImageURL: 'http://i.imgflip.com/1bij.jpg'
    });
    const [memeImage, setMemeImage] = useState([]);

    useEffect(() => {
        fetch("https://api.imgflip.com/get_memes")
            .then(response => response.json())
            .then(data => setMemeImage(data.data.memes))
    }
        , []);

    function getMemeImage() {
        const randomIndex = Math.floor(Math.random() * memeImage.length);
        const randomMeme = memeImage[randomIndex];
        setMemes(prevMemes => ({
            ...prevMemes,
            ImageURL: randomMeme.url
        }));
    }

    function handleChange(event) {
        const { name, value } = event.currentTarget;
        setMemes(prevMemes => ({ ...prevMemes, [name]: value }));
    }

    return (
        <main>
            <div className="form">
                <label>Top Text
                    <input
                        type="text"
                        placeholder="One does not simply"
                        name="topText"
                        onChange={handleChange}
                        value={memes.topText}
                    />
                </label>

                <label>Bottom Text
                    <input
                        type="text"
                        placeholder="Walk into Mordor"
                        name="bottomText"
                        onChange={handleChange}
                        value={memes.bottomText}
                    />
                </label>
                <button onClick={getMemeImage}>Get a new meme image 🖼</button>
            </div>
            <div className="meme">
                <img src={memes.ImageURL} />
                <span className="top">{memes.topText}</span>
                <span className="bottom">{memes.bottomText}</span>
            </div>
        </main>
    )
}