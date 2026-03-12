"use client"

import axios from "axios"
import { useState } from "react"

export default function Home() {

  const [image, setImage] = useState<string | null>(null)
  const [originalImage, setOriginalImage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const [history,setHistory] = useState<string[]>([])
  const [redoStack,setRedoStack] = useState<string[]>([])

  const [brightness,setBrightness] = useState(100)
  const [contrast,setContrast] = useState(100)
  const [saturation,setSaturation] = useState(100)

  const [format,setFormat] = useState("png")
  

  const API = "https://rockview-api.onrender.com"


  // Upload Image
  const uploadImage = (e:any)=>{

    const file = e.target.files[0]
    if(!file) return

    const url = URL.createObjectURL(file)

    setImage(url)
    setOriginalImage(url)

    setHistory([url])      // start history fresh
    setRedoStack([])

  }


  // Save history helper
  const saveHistory = (url:string)=>{

    setHistory(prev => [...prev,url])
    setRedoStack([])

  }


  // Call backend tools
  const callAPI = async (endpoint:string)=>{

    if(!image) return

    try{

      setLoading(true)

      const res = await fetch(image)
      const blob = await res.blob()

      const formData = new FormData()
      formData.append("file",blob)

      const response = await axios.post(
        API + "/" + endpoint,
        formData,
        {responseType:"blob"}
      )

      const url = URL.createObjectURL(response.data)

      setImage(url)
      setOriginalImage(url)
      saveHistory(url)

    }catch(err){
      console.error(err)
      alert("Processing failed")
    }finally{
      setLoading(false)
    }

  }


  // Adjustments sliders
  const adjustImage = async(type:string,value:number)=>{

    if(!originalImage) return

    const res = await fetch(originalImage)
    const blob = await res.blob()

    const formData = new FormData()
    formData.append("file",blob)
    formData.append("value",value.toString())

    const response = await axios.post(
      API + "/" + type,
      formData,
      {responseType:"blob"}
    )

    const url = URL.createObjectURL(response.data)

    setImage(url)
    saveHistory(url)

  }


  // Undo
  const undo = ()=>{

    if(history.length < 2) return

    const newHistory = [...history]
    const last = newHistory.pop()

    if(last) setRedoStack(prev => [...prev,last])

    const previous = newHistory[newHistory.length-1]

    setHistory(newHistory)
    setImage(previous)
    setOriginalImage(previous)

  }


  // Redo
  const redo = ()=>{

    if(redoStack.length === 0) return

    const stack = [...redoStack]
    const next = stack.pop()

    if(!next) return

    setRedoStack(stack)
    setHistory(prev => [...prev,next])

    setImage(next)
    setOriginalImage(next)

  }


  // Download
  const downloadImage = ()=>{

  if(!image) return

  const img = new Image()
  img.src = image

  img.onload = ()=>{

    const canvas = document.createElement("canvas")
    canvas.width = img.width
    canvas.height = img.height

    const ctx = canvas.getContext("2d")
    if(!ctx) return

    ctx.drawImage(img,0,0)

    let mime = "image/png"

    if(format === "jpg") mime = "image/jpeg"
    if(format === "webp") mime = "image/webp"

    const url = canvas.toDataURL(mime)

    const a = document.createElement("a")
    a.href = url
    a.download = "edited-image." + format
    a.click()

  }

}


  return(

    <div className="editor">

      <div className="topbar">

        <h1>ROCKVIEW PHOTO STUDIO</h1>

        <div className="actions">

        <button onClick={undo}>↶ Undo</button>
        <button onClick={redo}>↷ Redo</button>
        <div className="downloadBox">

        <select
        value={format}
        onChange={(e)=>setFormat(e.target.value)}
        >

        <option value="png">PNG</option>
        <option value="jpg">JPG</option>
        <option value="webp">WEBP</option>

        </select>

        <button onClick={downloadImage}>
        ⬇ Download
        </button>

        </div>

          <button onClick={()=>window.location.reload()}>
            Reset
          </button>

        </div>

      </div>


      {/* Upload Box */}

      {!image && (

        <div className="uploadBox">

          <input
            type="file"
            accept="image/*"
            onChange={uploadImage}
            id="fileUpload"
            hidden
          />

          <label htmlFor="fileUpload" className="uploadLabel">

            <div className="uploadContent">
              <p>📁 Click to Upload Image</p>
              <span>PNG, JPG up to 10MB</span>
            </div>

          </label>

        </div>

      )}



      {image && (

      <div className="workspace">

        <div className="tools">

          <button onClick={()=>callAPI("remove-background")}>
            Remove BG
          </button>

          <button onClick={()=>callAPI("smooth")}>
            Skin Smooth
          </button>

          <button onClick={()=>callAPI("enhance")}>
            Face Enhance
          </button>

          <button onClick={()=>callAPI("vintage")}>
            Vintage
          </button>

          <button onClick={()=>callAPI("cool")}>
            Cool
          </button>

        </div>



        <div className="canvas">

          {loading && <p>Processing...</p>}

          <img
            src={image}
            style={{
              maxWidth:"100%",
              borderRadius:"8px"
            }}
          />

        </div>



        <div className="adjustments">

          <h3>Adjustments</h3>

          <label>Brightness</label>
          <input
            type="range"
            min="50"
            max="200"
            value={brightness}
            onChange={(e)=>{

              const val = Number(e.target.value)
              setBrightness(val)

              adjustImage("brightness",val)

            }}
          />


          <label>Contrast</label>
          <input
            type="range"
            min="50"
            max="200"
            value={contrast}
            onChange={(e)=>{

              const val = Number(e.target.value)
              setContrast(val)

              adjustImage("contrast",val)

            }}
          />


          <label>Saturation</label>
          <input
            type="range"
            min="50"
            max="200"
            value={saturation}
            onChange={(e)=>{

              const val = Number(e.target.value)
              setSaturation(val)

              adjustImage("saturation",val)

            }}
          />

        </div>

      </div>

      )}

    </div>

  )

}
