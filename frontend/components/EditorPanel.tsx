import axios from "axios"

export default function EditorPanel({image,setImage}){

const applySmooth = async ()=>{

const formData = new FormData()
formData.append("file",image)

const res = await axios.post(
"http://127.0.0.1:8000/smooth",
formData,
{responseType:"blob"}
)

setImage(URL.createObjectURL(res.data))
}

return(

<div>

<button onClick={applySmooth}>
Skin Smooth
</button>

</div>

)
}
