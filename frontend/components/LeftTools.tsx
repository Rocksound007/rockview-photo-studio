export default function LeftTools({ tools }: any) {

  return (

    <div style={{
      width:200,
      background:"#1f1f1f",
      color:"white",
      padding:20
    }}>

      <h3>Tools</h3>

      <button onClick={tools.removeBg}>Remove BG</button>
      <br /><br />

      <button onClick={tools.smooth}>Skin Smooth</button>
      <br /><br />

      <button onClick={tools.enhance}>Enhance Face</button>

    </div>

  )
}
