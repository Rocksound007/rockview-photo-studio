export default function RightPanel({ adjustments }: any) {

  return (

    <div style={{
      width:220,
      background:"#1f1f1f",
      color:"white",
      padding:20
    }}>

      <h3>Adjustments</h3>

      <button onClick={adjustments.brightness}>
        Brightness
      </button>

      <br /><br />

      <button onClick={adjustments.contrast}>
        Contrast
      </button>

      <br /><br />

      <button onClick={adjustments.vintage}>
        Vintage Filter
      </button>

    </div>

  )
}
