export default function TopBar({ exportImage }: any) {

  return (

    <div style={{
      height:60,
      background:"#111",
      color:"white",
      display:"flex",
      alignItems:"center",
      justifyContent:"space-between",
      padding:"0 20px"
    }}>

      <h2>AI Photo Editor</h2>

      <div>

        <button style={{marginRight:10}}>Undo</button>

        <button style={{marginRight:10}}>Redo</button>

        <button onClick={exportImage}>
          Export
        </button>

      </div>

    </div>

  )
}
