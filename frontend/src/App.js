import { useState } from "react";
import "./App.css";
import { generateShape } from "./api/generateShape";

function App() {
  const [input, setInput] = useState("");
  const [spec, setSpec] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!input.trim()) return;

    setLoading(true);

    const data = await generateShape(input);
    const finalSpec = Array.isArray(data) ? data[0] : data;

    setSpec(finalSpec);
    setLoading(false);

    draw(finalSpec);
  };

  function draw(data) {
    if (!data || !data.shapes) return;

    const canvas = document.getElementById("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = data.canvas?.width || 400;
    canvas.height = data.canvas?.height || 400;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    data.shapes.forEach((shape) => {
      if (shape.type === "triangle") drawTriangle(ctx, shape.points);
      if (shape.type === "circle") drawCircle(ctx, shape.center, shape.radius);
    });
  }

  function drawTriangle(ctx, pts) {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    ctx.lineTo(pts[1].x, pts[1].y);
    ctx.lineTo(pts[2].x, pts[2].y);
    ctx.closePath();
    ctx.stroke();
  }

  function drawCircle(ctx, center, radius) {
    ctx.beginPath();
    ctx.arc(center.x, center.y, radius, 0, Math.PI * 2);
    ctx.stroke();
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Geometry Drawer</h2>
      <p>Currently working with triangle and circles only</p>

      <input
        type="text"
        placeholder="Enter shape description"
        onChange={(e) => setInput(e.target.value)}
        style={{ marginRight: "10px" }}
      />

      <button onClick={handleGenerate} disabled={loading}>
        {loading ? "Generating..." : "Generate"}
      </button>

      <div>
        <canvas
          id="canvas"
          style={{ border: "1px solid black", marginTop: "20px" }}
        ></canvas>
      </div>

      
      <br/><br/><p><b>Backend Response JSON:</b></p>
      <pre>{JSON.stringify(spec, null, 2)}</pre>
    </div>
  );
}

export default App;
