class Graph {
  constructor(directed = false) {
    this.adjList = new Map();
    this.directed = directed;
  }

  // Add a vertex if it doesn't already exist
  addVertex(vertex) {
    if (!this.adjList.has(vertex)) {
      this.adjList.set(vertex, []);
    }
  }

  // Add an edge
  addEdge(vertex1, vertex2) {
    this.addVertex(vertex1);
    this.addVertex(vertex2);

    this.adjList.get(vertex1).push(vertex2);

    // Add the reverse edge for an undirected graph
    if (!this.directed) {
      this.adjList.get(vertex2).push(vertex1);
    }
  }

  // Remove an edge
  removeEdge(vertex1, vertex2) {
    if (this.adjList.has(vertex1)) {
      this.adjList.set(
        vertex1,
        this.adjList.get(vertex1).filter((v) => v !== vertex2),
      );
    }

    // Remove the reverse edge for an undirected graph
    if (!this.directed && this.adjList.has(vertex2)) {
      this.adjList.set(
        vertex2,
        this.adjList.get(vertex2).filter((v) => v !== vertex1),
      );
    }
  }

  // Check whether an edge exists
  hasEdge(vertex1, vertex2) {
    return (
      this.adjList.has(vertex1) && this.adjList.get(vertex1).includes(vertex2)
    );
  }

  // Print the graph
  printGraph() {
    for (const [vertex, neighbors] of this.adjList) {
      console.log(`${vertex} -> ${neighbors.join(", ")}`);
    }
  }

  // Depth-First Search
  DFS(startVertex) {
    if (!this.adjList.has(startVertex)) {
      console.log("Starting vertex does not exist.");
      return;
    }

    const visited = new Set();
    const result = [];

    const dfsRecursive = (vertex) => {
      visited.add(vertex);
      result.push(vertex);

      for (const neighbor of this.adjList.get(vertex)) {
        if (!visited.has(neighbor)) {
          dfsRecursive(neighbor);
        }
      }
    };

    dfsRecursive(startVertex);

    console.log("DFS:", result.join(" -> "));
    return result;
  }

  // Breadth-First Search
  BFS(startVertex) {
    if (!this.adjList.has(startVertex)) {
      console.log("Starting vertex does not exist.");
      return;
    }

    const visited = new Set();
    const queue = [];
    const result = [];

    visited.add(startVertex);
    queue.push(startVertex);

    while (queue.length > 0) {
      const vertex = queue.shift();
      result.push(vertex);

      for (const neighbor of this.adjList.get(vertex)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    console.log("BFS:", result.join(" -> "));
    return result;
  }
}

// -------------------------
// Testing the Graph
// -------------------------

const graph = new Graph(false); // false = undirected graph

// Add edges
graph.addEdge("A", "B");
graph.addEdge("A", "C");
graph.addEdge("B", "D");
graph.addEdge("C", "D");

// Print graph
console.log("Graph:");
graph.printGraph();

// Check edges
console.log("\nEdge A-B exists:", graph.hasEdge("A", "B"));
console.log("Edge A-D exists:", graph.hasEdge("A", "D"));

// DFS and BFS starting from A
console.log("\nTraversals:");
graph.DFS("A");
graph.BFS("A");

// Remove an edge
console.log("\nRemoving edge A-C...");
graph.removeEdge("A", "C");

// Print graph again
graph.printGraph();
