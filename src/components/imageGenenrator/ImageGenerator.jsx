import React, { useState } from 'react'
import { useRef } from 'react'
import "./ImageGenerator.css"
import default_image from "../../assets/default_image.svg"

const ImageGenerator = () => {

    const [image_url, setImage_url] = useState("/")
    let inputRef = useRef(null);

    const imageGenerator = async () => {
        if (inputRef.current.value === "") {
            return 0;
        }

        const response = await fetch(
            "https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization:
                        "Bearer sk-ZuhklVVgjGx2UuL8fH7tKWjvxIQaGM3gCdSw2VTczOKue3O4",
                    "User-Agent": "Chrome",
                },
                body: JSON.stringify({
                    text_prompts: [
                        { text: inputRef.current.value }   // ✅ correct format
                    ],
                    n: 1,
                    size: "512x512",
                }),
            }
        );
        let data = await response.json()
        if (data.artifacts && data.artifacts.length > 0) {
            const base64Image = data.artifacts[0].base64;
            const imgUrl = `data:image/png;base64,${base64Image}`;
            setImage_url(imgUrl);
        }
    }
    return (
        <div className='ai-image-generator'>
            <div className='header'>Ai Image <span>Generator</span></div>
            <div className="img-loading">
                <div className='image'> <img src={image_url === "/" ? default_image : image_url} alt="" /></div>
                <div className="loading">
                    <div className='loading-bar'></div>
                    <div className='loading-text'>loading....</div>
                </div>
            </div>
            <div className="search-box">
                <input type="text" ref={inputRef} className='search-input' placeholder='Describe what you want to see' />
                <div className="generate-btn" onClick={() => { imageGenerator() }}>Generate</div>
            </div>
        </div>
    )
}

export default ImageGenerator
