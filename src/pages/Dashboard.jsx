import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import QRCode from "qrcode";

const GRID_SIZE = 20;
const CELL_SIZE = 32;

const ELEMENTS = [
  { type: "wall", label: "Wall", color: "bg-muted-foreground" },
  { type: "door", label: "Door", color: "bg-primary" },
  { type: "stairs", label: "Stairs", color: "bg-accent" },
  { type: "lift", label: "Lift", color: "bg-neon-accent" },
  { type: "room", label: "Room", color: "bg-secondary" },
];

const Dashboard = () => {
  const [floors, setFloors] = useState([{ id: 0, name: "Ground Floor", cells: {} }]);
  const [activeFloor, setActiveFloor] = useState(0);
  const [selectedElement, setSelectedElement] = useState("wall");
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [roomName, setRoomName] = useState("");
  const [qrDataUrls, setQrDataUrls] = useState({});
  const [showQR, setShowQR] = useState(false);

  const currentFloor = floors[activeFloor];

  const handleCellClick = useCallback((x, y) => {
    setFloors((prev) => {
      const updated = [...prev];
      const cells = { ...updated[activeFloor].cells };
      const key = `${x}-${y}`;

      if (cells[key]?.type === selectedElement) {
        delete cells[key];
      } else {
        cells[key] = {
          type: selectedElement,
          rotation,
          name: selectedElement === "room" ? roomName || `Room ${Object.keys(cells).filter((k) => cells[k].type === "room").length + 1}` : undefined,
        };
      }
      updated[activeFloor] = { ...updated[activeFloor], cells };
      return updated;
    });
  }, [activeFloor, selectedElement, rotation, roomName]);

  const handleCellEnter = useCallback((x, y) => {
    if (isDragging) handleCellClick(x, y);
  }, [isDragging, handleCellClick]);

  const addFloor = () => {
    const id = floors.length;
    setFloors([...floors, { id, name: `Floor ${id}`, cells: {} }]);
    setActiveFloor(id);
  };

  const generateBlueprint = async () => {
    const blueprint = {
      id: `bp-${Date.now()}`,
      name: "Custom Blueprint",
      floors: floors.map((f) => ({
        ...f,
        elements: Object.entries(f.cells).map(([key, val]) => {
          const [x, y] = key.split("-").map(Number);
          return { x, y, ...val };
        }),
      })),
    };

    const urls = {};
    for (const floor of blueprint.floors) {
      const data = JSON.stringify({ blueprintId: blueprint.id, floorId: floor.id });
      urls[floor.id] = await QRCode.toDataURL(data, {
        width: 300,
        color: { dark: "#30d5c8", light: "#0d1117" },
      });
    }
    setQrDataUrls(urls);
    setShowQR(true);
  };

  const downloadQR = (floorId) => {
    const link = document.createElement("a");
    link.download = `floor-${floorId}-qr.png`;
    link.href = qrDataUrls[floorId];
    link.click();
  };

  const getCellColor = (type) => {
    const map = { wall: "bg-muted-foreground/80", door: "bg-primary/70", stairs: "bg-accent/70", lift: "bg-neon-accent/70", room: "bg-secondary" };
    return map[type] || "";
  };

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 gradient-radial-hero">
      <div className="container mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold font-display text-foreground mb-2">Blueprint Builder</h1>
          <p className="text-muted-foreground">Design your building layout and generate QR codes for AR navigation.</p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Toolbar */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:w-64 glass rounded-2xl p-5 space-y-5 neon-border h-fit">
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">Elements</h3>
              <div className="space-y-2">
                {ELEMENTS.map((el) => (
                  <button
                    key={el.type}
                    onClick={() => setSelectedElement(el.type)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      selectedElement === el.type ? "bg-primary/15 text-primary neon-border" : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                    }`}
                  >
                    <span className={`w-4 h-4 rounded ${el.color}`} />
                    {el.label}
                  </button>
                ))}
              </div>
            </div>

            {selectedElement === "room" && (
              <div>
                <label className="block text-sm text-muted-foreground mb-1.5">Room Name</label>
                <input
                  value={roomName}
                  onChange={(e) => setRoomName(e.target.value)}
                  placeholder="e.g. Lab A"
                  className="w-full px-3 py-2 rounded-xl bg-secondary/50 border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-all"
                />
              </div>
            )}

            <div>
              <label className="block text-sm text-muted-foreground mb-1.5">Rotation: {rotation}°</label>
              <input
                type="range"
                min="0"
                max="270"
                step="90"
                value={rotation}
                onChange={(e) => setRotation(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">Floors</h3>
              <div className="space-y-1.5">
                {floors.map((f, i) => (
                  <button
                    key={f.id}
                    onClick={() => setActiveFloor(i)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-all ${
                      activeFloor === i ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                    }`}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
              <button onClick={addFloor} className="w-full mt-2 px-3 py-2 rounded-xl text-sm text-primary border border-primary/30 hover:bg-primary/10 transition-all">
                + Add Floor
              </button>
            </div>

            <button
              onClick={generateBlueprint}
              className="w-full py-3 rounded-xl gradient-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Create Blueprint
            </button>
          </motion.div>

          {/* Grid */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex-1 glass rounded-2xl p-5 neon-border overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-muted-foreground">{currentFloor?.name}</h3>
              <span className="text-xs text-muted-foreground">Click or drag to place elements</span>
            </div>
            <div
              className="inline-grid border border-border/50 rounded-lg overflow-hidden"
              style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, ${CELL_SIZE}px)` }}
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
            >
              {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
                const x = idx % GRID_SIZE;
                const y = Math.floor(idx / GRID_SIZE);
                const cell = currentFloor?.cells[`${x}-${y}`];
                return (
                  <div
                    key={idx}
                    onMouseDown={() => handleCellClick(x, y)}
                    onMouseEnter={() => handleCellEnter(x, y)}
                    className={`border border-border/20 cursor-pointer hover:bg-primary/10 transition-colors relative flex items-center justify-center ${
                      cell ? getCellColor(cell.type) : ""
                    }`}
                    style={{ width: CELL_SIZE, height: CELL_SIZE, transform: cell ? `rotate(${cell.rotation || 0}deg)` : undefined }}
                    title={cell?.name || cell?.type || "Empty"}
                  >
                    {cell?.name && (
                      <span className="text-[6px] text-foreground font-medium leading-none text-center absolute" style={{ transform: `rotate(-${cell.rotation || 0}deg)` }}>
                        {cell.name.slice(0, 5)}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* QR Modal */}
        {showQR && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setShowQR(false)}>
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
            <motion.div
              initial={{ scale: 0.9 }} animate={{ scale: 1 }}
              className="relative glass-strong rounded-2xl p-8 neon-border max-w-lg w-full max-h-[80vh] overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-xl font-bold text-foreground mb-6">Blueprint QR Codes</h2>
              <div className="space-y-6">
                {floors.map((f) => (
                  <div key={f.id} className="flex items-center gap-4 p-4 bg-secondary/30 rounded-xl">
                    {qrDataUrls[f.id] && <img src={qrDataUrls[f.id]} alt={`QR for ${f.name}`} className="w-24 h-24 rounded-lg" />}
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{f.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">{Object.keys(f.cells).length} elements</p>
                      <button onClick={() => downloadQR(f.id)} className="mt-2 text-sm text-primary hover:text-primary/80 transition-colors">
                        Download PNG
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => setShowQR(false)} className="mt-6 w-full py-2.5 rounded-xl border border-border text-muted-foreground hover:text-foreground transition-colors">
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
