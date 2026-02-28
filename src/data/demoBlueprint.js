export const DEMO_BLUEPRINT = {
  id: "demo-college-001",
  name: "Tech University - Main Building",
  floors: [
    {
      id: 0,
      name: "Ground Floor",
      rooms: [
        { id: "r1", name: "Main Lobby", x: 5, y: 5, width: 4, height: 3, type: "room" },
        { id: "r2", name: "Auditorium", x: 10, y: 2, width: 5, height: 4, type: "room" },
        { id: "r3", name: "Cafeteria", x: 2, y: 9, width: 4, height: 3, type: "room" },
        { id: "r4", name: "Library", x: 10, y: 8, width: 5, height: 4, type: "room" },
        { id: "r5", name: "Reception", x: 5, y: 1, width: 3, height: 2, type: "room" },
      ],
      walls: [
        { x: 0, y: 0, width: 20, height: 1, type: "wall" },
        { x: 0, y: 0, width: 1, height: 14, type: "wall" },
        { x: 0, y: 13, width: 20, height: 1, type: "wall" },
        { x: 19, y: 0, width: 1, height: 14, type: "wall" },
      ],
      doors: [
        { x: 5, y: 0, rotation: 0, type: "door" },
        { x: 9, y: 5, rotation: 90, type: "door" },
      ],
      stairs: [{ x: 17, y: 1, type: "stairs" }],
      lifts: [{ x: 18, y: 6, type: "lift" }],
      navNodes: [
        { id: "n1", x: 5, y: 1, connectedTo: ["n2", "n3"] },
        { id: "n2", x: 5, y: 5, connectedTo: ["n1", "n4", "n5"] },
        { id: "n3", x: 10, y: 3, connectedTo: ["n1", "n6"] },
        { id: "n4", x: 3, y: 9, connectedTo: ["n2"] },
        { id: "n5", x: 12, y: 9, connectedTo: ["n2", "n6"] },
        { id: "n6", x: 17, y: 3, connectedTo: ["n3", "n5"] },
      ],
    },
    {
      id: 1,
      name: "First Floor",
      rooms: [
        { id: "r6", name: "Computer Lab A", x: 2, y: 2, width: 5, height: 3, type: "room" },
        { id: "r7", name: "Computer Lab B", x: 10, y: 2, width: 5, height: 3, type: "room" },
        { id: "r8", name: "Lecture Hall 101", x: 2, y: 7, width: 6, height: 4, type: "room" },
        { id: "r9", name: "Faculty Office", x: 12, y: 7, width: 4, height: 4, type: "room" },
      ],
      walls: [
        { x: 0, y: 0, width: 20, height: 1, type: "wall" },
        { x: 0, y: 0, width: 1, height: 14, type: "wall" },
        { x: 0, y: 13, width: 20, height: 1, type: "wall" },
        { x: 19, y: 0, width: 1, height: 14, type: "wall" },
      ],
      doors: [
        { x: 7, y: 3, rotation: 90, type: "door" },
        { x: 9, y: 3, rotation: 90, type: "door" },
      ],
      stairs: [{ x: 17, y: 1, type: "stairs" }],
      lifts: [{ x: 18, y: 6, type: "lift" }],
      navNodes: [
        { id: "n7", x: 4, y: 3, connectedTo: ["n8", "n9"] },
        { id: "n8", x: 12, y: 3, connectedTo: ["n7", "n10"] },
        { id: "n9", x: 4, y: 8, connectedTo: ["n7"] },
        { id: "n10", x: 13, y: 8, connectedTo: ["n8"] },
      ],
    },
  ],
};
