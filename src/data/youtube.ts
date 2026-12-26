export type Video = { id: string; title: string }

export type Playlist = {
  id: string
  title: string
  description: string
  videos: Video[]
}

export const CHANNEL = 'https://www.youtube.com/@AbdelrhmanSersawy'

export const PLAYLISTS: Playlist[] = [
  {
    id: "PLAw15AnTPFl-XiybIMqTcOiE_WBQa0aVi",
    title: "Competitive Programming Editorial",
    description: "Arabic lectures on algorithms and data structures for competitive programming.",
    videos: [
      { id: "ls_QVRjquaI", title: "Introduction to Dynamic programming (recursive, iterative approaches)" },
      { id: "tvh47wMjeEA", title: "Breadth first search algorithm (Graph theory)" },
      { id: "UrDl9efWaFw", title: "Graph theory (Bipartite Graphs, Topological Sorting, Grid Graphs)" },
      { id: "8T5wb1AQhrk", title: "Complete Search (Backtracking, masking, All permutations)" },
      { id: "cjQMc_0yIvk", title: "Prime and Composite solving problems (Part 3)" },
      { id: "nb1LJU6nURE", title: "Prime and Composite solving problems (Part 2)" },
      { id: "MxQPntwurfU", title: "Prime and Composite solving problems (Part 1)" },
      { id: "RBC3EeOIkT4", title: "Greedy (Stay ahead, Exchange argument, Structure argument)" },
      { id: "D5XOTZ518S4", title: "Bitwise operators (Part 3)" },
      { id: "mQizHlEKrIA", title: "Bitwise operators (Part 2)" },
      { id: "82qVMWtY18w", title: "Bitwise operators (Part 1)" },
      { id: "ZqNNHDT2-Zc", title: "Range Queries (Part 1)" },
      { id: "TlYtrARMugw", title: "Range Queries (Part 2)" },
      { id: "7cQQTjNz5Uw", title: "Graph Basics (Part 1)" },
      { id: "BF_-owzQ7wU", title: "Graph Basics (Part 2)" },
      { id: "DPVeeVq9jWk", title: "Contest Team Strategy" },
      { id: "pNmISEk052Y", title: "DP on Trees" },
      { id: "Q_xH-clyzCQ", title: "DP Optimization: Tree Re-rooting (Solving All roots)" },
      { id: "K8pzuDmE_b4", title: "Sum Series: Sigma & Pi Notation, Arithmetic & Geometric Progressions" },
      { id: "nNW9TGZWfI4", title: "Combinatorics: Rule of Sum, Rule of Product, Permutations and Combinations" },
      { id: "blGU0gr01Qg", title: "Introduction to Matrix expo" },
      { id: "Lzj8Vm0GnR0", title: "Persistent Segment tree" },
      { id: "ZkA4Fe5-gjw", title: "Parallel Binary Search" },
    ],
  },
  {
    id: "PLAw15AnTPFl_xjLvZOG496gb-NQKmorDU",
    title: "Problem Solving Topics Editorial",
    description: "Editorials organized by problem-solving technique.",
    videos: [
      { id: "61yhQEjwfPQ", title: "Recursion & Complete Search (Backtracking, All permutation, Bitmasking)" },
      { id: "_Lr60OHxvlQ", title: "Two Pointer & Sliding Window" },
      { id: "0TaDBGFWrRQ", title: "Monotonic stack" },
      { id: "xxxTL5uZBSU", title: "Monotonic Queue (Deque): Sliding Window Min/Max" },
      { id: "lqFg_SyvPn4", title: "Bit Manipulations" },
      { id: "eKqfMFwAKHA", title: "Binary search" },
      { id: "iomRcNeyF3A", title: "Prefix Sum" },
      { id: "HVkKgGhy_ns", title: "Priority Queue" },
    ],
  },
  {
    id: "PLAw15AnTPFl_CS8sljvkNdf6WDf0LwHlM",
    title: "ICPC Menofia Website Tutorial",
    description: "How to use and contribute to the ICPC Menofia community website.",
    videos: [
      { id: "FiyglrzenlM", title: "Getting Started and Setup with ICPC Menofia Website" },
      { id: "XByTxlVSWdk", title: "Overview of the ICPC Menofia Website" },
      { id: "vO-R4AgfFc8", title: "Guide to Adding New Materials" },
      { id: "NPQGg47n1HM", title: "Guide to Adding New News" },
      { id: "E-RrbN8NKYQ", title: "How to Update Your Fork on GitHub (Keep It In Sync with Upstream)? (Arabic)" },
      { id: "kcK2SDaJNJU", title: "Guide to creating a pull request" },
    ],
  },
]

export const VIDEO_COUNT = PLAYLISTS.reduce((n, p) => n + p.videos.length, 0)
