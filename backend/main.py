from fastapi import FastAPI, File, UploadFile, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse, Response
from rembg import remove
from PIL import Image
from backend.ai_tools.retouch import skin_smooth, brightness, contrast, saturation, sharpen
from backend.ai_tools.filters import vintage, cool
from ai_tools.enhance import face_enhance
from fastapi import Form
import io

app = FastAPI()

# Allow frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# Skin smoothing
# -----------------------------
@app.post("/smooth")
async def smooth(file: UploadFile = File(...)):
    img = Image.open(file.file)
    result = skin_smooth(img)
    buf = io.BytesIO()
    result.save(buf, format="PNG")
    buf.seek(0)
    return Response(buf.getvalue(), media_type="image/png")

# -----------------------------
# Face enhancement
# -----------------------------
@app.post("/enhance")
async def enhance(file: UploadFile = File(...)):
    img = Image.open(file.file)
    result = face_enhance(img)
    buf = io.BytesIO()
    result.save(buf, format="PNG")
    buf.seek(0)
    return Response(buf.getvalue(), media_type="image/png")

# -----------------------------
# Background removal
# -----------------------------
@app.post("/remove-background")
async def remove_background(file: UploadFile = File(...)):
    input_image = Image.open(file.file)
    output_image = remove(input_image)
    img_byte_arr = io.BytesIO()
    output_image.save(img_byte_arr, format="PNG")
    img_byte_arr.seek(0)
    return StreamingResponse(img_byte_arr, media_type="image/png")

# -----------------------------
# Vintage filter
# -----------------------------
@app.post("/vintage")
async def vintage_filter(file: UploadFile = File(...)):
    img = Image.open(file.file)
    result = vintage(img)
    buf = io.BytesIO()
    result.save(buf, format="PNG")
    buf.seek(0)
    return Response(buf.getvalue(), media_type="image/png")

# -----------------------------
# Cool filter
# -----------------------------
@app.post("/cool")
async def cool_filter(file: UploadFile = File(...)):
    img = Image.open(file.file)
    result = cool(img)
    buf = io.BytesIO()
    result.save(buf, format="PNG")
    buf.seek(0)
    return Response(buf.getvalue(), media_type="image/png")

# -----------------------------
# Brightness adjustment
# -----------------------------
@app.post("/brightness")
async def brightness_adjust(file: UploadFile = File(...), value: float = Form(...)):

    img = Image.open(file.file).convert("RGB")

    result = brightness(img, value/100)

    buf = io.BytesIO()
    result.save(buf, format="PNG")
    buf.seek(0)

    return Response(buf.getvalue(), media_type="image/png")
# -----------------------------
# Contrast adjustment
# -----------------------------
@app.post("/contrast")
async def contrast_adjust(file: UploadFile = File(...), value: float = Form(...)):

    img = Image.open(file.file).convert("RGB")

    result = contrast(img, value/100)

    buf = io.BytesIO()
    result.save(buf, format="PNG")
    buf.seek(0)

    return Response(buf.getvalue(), media_type="image/png")


# -----------------------------
# Saturation adjustment
# -----------------------------
@app.post("/saturation")
async def saturation_adjust(file: UploadFile = File(...), value: float = Form(...)):

    img = Image.open(file.file).convert("RGB")

    result = saturation(img, value/100)

    buf = io.BytesIO()
    result.save(buf, format="PNG")
    buf.seek(0)

    return Response(buf.getvalue(), media_type="image/png")
