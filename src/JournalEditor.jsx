
import { useEffect, useRef, useState } from "react";
import {
  Canvas,
  Textbox,
  Rect,
} from "fabric";
import { jsPDF } from "jspdf";
import {
  ArrowLeft, BookOpen, Type, ImagePlus, Sticker,
  Undo2, Redo2, Download, Save, Trash2,
  RotateCcw, Palette, MousePointer2, Plus
} from "lucide-react";

const papers = [
  { name: "Cream", color: "#fffaf0" },
  { name: "Vintage", color: "#e9d8bb" },
  { name: "Pink", color: "#f3dce0" },
  { name: "Lavender", color: "#e4dff0" },
  { name: "Sage", color: "#e4eadc" },
  { name: "White", color: "#ffffff" },
];

const stickers = ["🌷", "🌼", "🦋", "♡", "✿", "✦", "🎀", "☁️", "🌸", "⭐", "🍓", "🧸"];
const tapes = ["▰", "▱", "〰", "✿", "♡"];

export default function JournalEditor({ journal, onBack }) {
  const canvasElement = useRef(null);
  const canvasRef = useRef(null);
  const fileInput = useRef(null);
  const history = useRef([]);
  const historyIndex = useRef(-1);

  const [selectedTool, setSelectedTool] = useState("select");
  const [selectedObject, setSelectedObject] = useState(null);
  const [background, setBackground] = useState("#fffaf0");
  const [customColor, setCustomColor] = useState("#fffaf0");
  const [activePanel, setActivePanel] = useState("papers");
  const [textInput, setTextInput] = useState("Write your thoughts...");
  const [saved, setSaved] = useState(false);

  const saveHistory = (canvas) => {
    const json = JSON.stringify(canvas.toJSON());
    const items = history.current;

    items.splice(historyIndex.current + 1);
    items.push(json);

    if (items.length > 30) items.shift();

    historyIndex.current = items.length - 1;
  };

  useEffect(() => {
    const canvas = new Canvas(canvasElement.current, {
      width: 760,
      height: 520,
      backgroundColor: background,
      preserveObjectStacking: true,
      selection: true,
    });

    canvasRef.current = canvas;

    const updateSelection = () => {
      const object = canvas.getActiveObject();
      setSelectedObject(object ? { fill: object.fill || "#59483e" } : null);
    };

    const recordChange = () => {
      saveHistory(canvas);
    };

    canvas.on("selection:created", updateSelection);
    canvas.on("selection:updated", updateSelection);
    canvas.on("selection:cleared", updateSelection);

    canvas.on("object:modified", recordChange);
    canvas.on("object:added", recordChange);
    canvas.on("object:removed", recordChange);

    saveHistory(canvas);

    if (journal.type === "Notebook") {
      for (let y = 50; y < 520; y += 30) {
        canvas.add(
          new Rect({
            left: 0,
            top: y,
            width: 760,
            height: 1,
            fill: "#e5d5d0",
            selectable: false,
            evented: false,
            excludeFromExport: false,
          })
        );
      }

      canvas.add(
        new Rect({
          left: 55,
          top: 0,
          width: 1,
          height: 520,
          fill: "#dba6a6",
          selectable: false,
          evented: false,
        })
      );

      canvas.requestRenderAll();
      saveHistory(canvas);
    }

    return () => {
      canvas.dispose();
      canvasRef.current = null;
    };
  }, []);

  const getCanvas = () => canvasRef.current;

  const addText = () => {
    const canvas = getCanvas();
    if (!canvas || !textInput.trim()) return;

    const text = new Textbox(textInput, {
      left: 150,
      top: 150,
      width: 350,
      fontSize: 25,
      fontFamily: "Georgia",
      fill: "#59483e",
      editable: true,
      cornerColor: "#bd8584",
      borderColor: "#bd8584",
      transparentCorners: false,
    });

    canvas.add(text);
    canvas.setActiveObject(text);
    canvas.requestRenderAll();
  };

  const addSticker = (sticker) => {
    const canvas = getCanvas();
    if (!canvas) return;

    const object = new Textbox(sticker, {
      left: 300,
      top: 180,
      width: 100,
      fontSize: 55,
      textAlign: "center",
      fill: "#59483e",
      fontFamily: "Arial",
    });

    canvas.add(object);
    canvas.setActiveObject(object);
    canvas.requestRenderAll();
  };

  const addTape = (tape) => {
    const canvas = getCanvas();
    if (!canvas) return;

    const object = new Textbox(tape, {
      left: 250,
      top: 70,
      width: 160,
      fontSize: 38,
      fill: "#d9a9a0",
      textAlign: "center",
      angle: -8,
    });

    canvas.add(object);
    canvas.setActiveObject(object);
    canvas.requestRenderAll();
  };

  const changeBackground = (color) => {
    const canvas = getCanvas();
    if (!canvas) return;

    setBackground(color);
    setCustomColor(color);
    canvas.backgroundColor = color;
    canvas.requestRenderAll();
    saveHistory(canvas);
  };

  const changeSelectedColor = (color) => {
    const canvas = getCanvas();
    const object = canvas?.getActiveObject();

    if (!object) return;

    object.set("fill", color);
    object.setCoords();
    canvas.requestRenderAll();
    setSelectedObject({ fill: color });
  };

  const deleteSelected = () => {
    const canvas = getCanvas();
    const object = canvas?.getActiveObject();

    if (!canvas || !object) return;

    canvas.remove(object);
    canvas.discardActiveObject();
    canvas.requestRenderAll();
    setSelectedObject(null);
  };

  const undo = async () => {
    const canvas = getCanvas();
    if (!canvas || historyIndex.current <= 0) return;

    historyIndex.current -= 1;
    const json = history.current[historyIndex.current];

    await canvas.loadFromJSON(json);
    canvas.requestRenderAll();
  };

  const redo = async () => {
    const canvas = getCanvas();
    if (!canvas || historyIndex.current >= history.current.length - 1) return;

    historyIndex.current += 1;
    const json = history.current[historyIndex.current];

    await canvas.loadFromJSON(json);
    canvas.requestRenderAll();
  };

  const saveJournal = () => {
    const canvas = getCanvas();
    if (!canvas) return;

    const data = {
      title: journal.title,
      type: journal.type,
      background,
      canvas: canvas.toJSON(),
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem(
      `journally-${journal.id || journal.title}`,
      JSON.stringify(data)
    );

    setSaved(true);
  };

  const exportPNG = () => {
    const canvas = getCanvas();
    if (!canvas) return;

    canvas.discardActiveObject();
    canvas.requestRenderAll();

    const link = document.createElement("a");
    link.download = `${journal.title}.png`;
    link.href = canvas.toDataURL({
      format: "png",
      multiplier: 2,
    });

    link.click();
  };

  const exportPDF = () => {
    const canvas = getCanvas();
    if (!canvas) return;

    canvas.discardActiveObject();
    canvas.requestRenderAll();

    const image = canvas.toDataURL({
      format: "png",
      multiplier: 2,
    });

    const pdf = new jsPDF({
      orientation: "landscape",
      unit: "px",
      format: [760, 520],
    });

    pdf.addImage(image, "PNG", 0, 0, 760, 520);
    pdf.save(`${journal.title}.pdf`);
  };

  const uploadImage = async (event) => {
    const file = event.target.files?.[0];
    const canvas = getCanvas();

    if (!file || !canvas) return;
    if (!file.type.startsWith("image/")) return;

    const { FabricImage } = await import("fabric");
    const url = URL.createObjectURL(file);

    try {
      const image = await FabricImage.fromURL(url);

      image.scaleToWidth(Math.min(220, image.width || 220));
      image.set({
        left: 180,
        top: 130,
        cornerColor: "#bd8584",
        borderColor: "#bd8584",
      });

      canvas.add(image);
      canvas.setActiveObject(image);
      canvas.requestRenderAll();
    } finally {
      URL.revokeObjectURL(url);
      event.target.value = "";
    }
  };

  const moveLayer = (direction) => {
    const canvas = getCanvas();
    const object = canvas?.getActiveObject();

    if (!canvas || !object) return;

    if (direction === "front") canvas.bringObjectToFront(object);
    if (direction === "back") canvas.sendObjectToBack(object);

    canvas.requestRenderAll();
  };

  const resetCanvas = () => {
    const canvas = getCanvas();
    if (!canvas) return;

    canvas.clear();
    canvas.backgroundColor = background;
    canvas.requestRenderAll();
    saveHistory(canvas);
  };

  const panelButton = (name, icon, label) => (
    <button
      onClick={() => setActivePanel(name)}
      className={`flex flex-col items-center gap-1 rounded-xl p-3 text-xs transition ${
        activePanel === name
          ? "bg-[#f1e1dc] text-[#ad7473]"
          : "text-[#8d796b] hover:bg-[#f8eee6]"
      }`}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#f8f3ec] text-[#59483e]">
      {/* TOP BAR */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e8dcd0] bg-[#fffaf5] px-5 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="rounded-lg p-2 hover:bg-[#f3e7dc]"
          >
            <ArrowLeft size={20} />
          </button>

          <div>
            <h1 className="font-serif text-xl italic">
              Journally <span className="text-[#bd8584]">♡</span>
            </h1>
            <p className="text-xs text-[#a18b7b]">{journal.title}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={undo}
            title="Undo"
            className="rounded-lg p-2 hover:bg-[#f3e7dc]"
          >
            <Undo2 size={18} />
          </button>

          <button
            onClick={redo}
            title="Redo"
            className="rounded-lg p-2 hover:bg-[#f3e7dc]"
          >
            <Redo2 size={18} />
          </button>

          <button
            onClick={saveJournal}
            className="flex items-center gap-2 rounded-full border border-[#d9c6b7] px-4 py-2 text-xs hover:bg-[#f3e7dc]"
          >
            <Save size={15} /> {saved ? "Saved" : "Save"}
          </button>

          <div className="relative group">
            <button className="flex items-center gap-2 rounded-full bg-[#bd8584] px-4 py-2 text-xs text-white hover:bg-[#a96f70]">
              <Download size={15} /> Export
            </button>
            <div className="absolute right-0 top-full z-30 hidden w-36 rounded-xl border border-[#eaded0] bg-white p-2 shadow-xl group-hover:block">
              <button onClick={exportPNG} className="w-full rounded-lg p-2 text-left text-xs hover:bg-[#f7eee8]">
                Export PNG
              </button>
              <button onClick={exportPDF} className="w-full rounded-lg p-2 text-left text-xs hover:bg-[#f7eee8]">
                Export PDF
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* EDITOR */}
      <div className="flex flex-1 flex-col lg:flex-row">
        {/* LEFT SIDEBAR */}
        <aside className="flex w-full flex-col border-b border-[#e8dcd0] bg-[#fffaf5] lg:w-64 lg:border-b-0 lg:border-r">
          <div className="grid grid-cols-5 gap-1 border-b border-[#eee2d7] p-2 lg:grid-cols-3">
            {panelButton("papers", <BookOpen size={19} />, "Papers")}
            {panelButton("stickers", <Sticker size={19} />, "Stickers")}
            {panelButton("tapes", <Sticker size={19} />, "Tapes")}
            {panelButton("text", <Type size={19} />, "Text")}
            {panelButton("photos", <ImagePlus size={19} />, "Photos")}
          </div>

          <div className="p-4">
            {activePanel === "papers" && (
              <div>
                <h3 className="mb-4 font-serif text-lg">Paper collection</h3>
                <div className="grid grid-cols-2 gap-3">
                  {papers.map((paper) => (
                    <button
                      key={paper.name}
                      onClick={() => changeBackground(paper.color)}
                      className="overflow-hidden rounded-xl border border-[#e9ddd1] text-left"
                    >
                      <div className="h-16" style={{ backgroundColor: paper.color }} />
                      <p className="bg-white p-2 text-xs">{paper.name}</p>
                    </button>
                  ))}
                </div>

                <label className="mt-5 block text-xs font-semibold">
                  Custom paper colour
                </label>
                <input
                  type="color"
                  value={customColor}
                  onChange={(e) => changeBackground(e.target.value)}
                  className="mt-2 h-10 w-full cursor-pointer rounded-lg"
                />
              </div>
            )}

            {activePanel === "stickers" && (
              <div>
                <h3 className="mb-4 font-serif text-lg">Little stickers</h3>
                <div className="grid grid-cols-4 gap-2">
                  {stickers.map((sticker, index) => (
                    <button
                      key={index}
                      onClick={() => addSticker(sticker)}
                      className="rounded-xl bg-[#f8eee6] p-3 text-2xl hover:bg-[#f1e1dc]"
                    >
                      {sticker}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activePanel === "tapes" && (
              <div>
                <h3 className="mb-4 font-serif text-lg">Washi tapes</h3>
                <div className="space-y-3">
                  {tapes.map((tape, index) => (
                    <button
                      key={index}
                      onClick={() => addTape(tape)}
                      className="block w-full rounded-lg border border-[#e9ddd1] bg-[#f3dcd0] p-3 text-xl text-[#a36e68] hover:rotate-1"
                    >
                      {tape}  Washi tape
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activePanel === "text" && (
              <div>
                <h3 className="mb-4 font-serif text-lg">Add your words</h3>
                <textarea
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  className="h-28 w-full rounded-xl border border-[#e9ddd1] bg-white p-3 text-sm outline-none focus:border-[#bd8584]"
                  placeholder="Write something..."
                />
                <button
                  onClick={addText}
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#bd8584] p-3 text-sm text-white hover:bg-[#a96f70]"
                >
                  <Plus size={16} /> Add text
                </button>
              </div>
            )}

            {activePanel === "photos" && (
              <div>
                <h3 className="mb-4 font-serif text-lg">Your photos</h3>
                <input
                  ref={fileInput}
                  type="file"
                  accept="image/*"
                  onChange={uploadImage}
                  className="hidden"
                />
                <button
                  onClick={() => fileInput.current?.click()}
                  className="flex w-full flex-col items-center gap-3 rounded-2xl border border-dashed border-[#cdb7a6] bg-[#fffaf5] p-8 text-center text-sm text-[#a78475]"
                >
                  <ImagePlus size={30} />
                  Upload a photo
                  <span className="text-xs">Choose an image from your device</span>
                </button>
              </div>
            )}
          </div>
        </aside>

        {/* CANVAS AREA */}
        <main className="flex min-w-0 flex-1 flex-col items-center p-4 md:p-8">
          <div className="mb-5 flex w-full max-w-[850px] flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold tracking-[2px] text-[#b17e70]">
                YOUR CREATIVE SPACE
              </p>
              <h2 className="font-serif text-xl">{journal.title}</h2>
            </div>

            <button
              onClick={resetCanvas}
              className="flex items-center gap-2 rounded-lg border border-[#e6d8cb] px-3 py-2 text-xs hover:bg-white"
            >
              <RotateCcw size={14} /> Clear page
            </button>
          </div>

          <div className="w-full max-w-[850px] overflow-auto rounded-xl border border-[#e6d8cb] bg-[#e8dfd5] p-4 shadow-inner">
            <div className="mx-auto w-[760px] max-w-none bg-white shadow-xl">
              <canvas ref={canvasElement} />
            </div>
          </div>

          {/* SELECTION CONTROLS */}
          <div className="mt-5 flex w-full max-w-[850px] flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e8dcd0] bg-[#fffaf5] p-4">
            <div className="flex items-center gap-2 text-xs text-[#8d796b]">
              <MousePointer2 size={16} />
              {selectedObject ? "Element selected" : "Select an element on your page"}
            </div>

            {selectedObject && (
              <div className="flex flex-wrap items-center gap-3">
                <label className="flex items-center gap-2 text-xs">
                  <Palette size={16} />
                  Color
                  <input
                    type="color"
                    value={selectedObject.fill}
                    onChange={(e) => changeSelectedColor(e.target.value)}
                    className="h-7 w-8 cursor-pointer"
                  />
                </label>

                <button
                  onClick={() => moveLayer("front")}
                  className="rounded-lg border px-3 py-2 text-xs hover:bg-[#f3e7dc]"
                >
                  Bring forward
                </button>

                <button
                  onClick={() => moveLayer("back")}
                  className="rounded-lg border px-3 py-2 text-xs hover:bg-[#f3e7dc]"
                >
                  Send backward
                </button>

                <button
                  onClick={deleteSelected}
                  className="flex items-center gap-1 rounded-lg bg-[#f7e2df] px-3 py-2 text-xs text-[#a45e5c]"
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            )}
          </div>

          <p className="mt-4 text-center text-xs text-[#a18b7b]">
            Drag elements to move · Use corner handles to resize and rotate
          </p>
        </main>
      </div>
    </div>
  );
}
