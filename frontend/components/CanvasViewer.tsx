export default function CanvasViewer({ image }: any) {

  return (

    <div style={{
      flex:1,
      display:"flex",
      alignItems:"center",
      justifyContent:"center",
      background:"#2c2c2c"
    }}>

      {image ? (
        <img src={image} style={{maxWidth:"80%"}} />
      ) : (
        <p style={{color:"white"}}>Upload an image</p>
      )}

    </div>

  )
}
