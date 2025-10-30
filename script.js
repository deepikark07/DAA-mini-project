document.getElementById("encodeBtn").addEventListener("click", () => {
  const text = document.getElementById("inputText").value;
  if (!text) return alert("Please enter some text!");

  const freq = getFrequencies(text);
  const tree = buildHuffmanTree(freq);
  const codes = generateCodes(tree);
  const encoded = encodeText(text, codes);

  const originalBits = text.length * 8;
  const compressedBits = encoded.length;
  const ratio = ((1 - compressedBits / originalBits) * 100).toFixed(2);

  document.getElementById("frequencies").textContent = JSON.stringify(freq, null, 2);
  document.getElementById("codes").textContent = JSON.stringify(codes, null, 2);
  document.getElementById("encoded").textContent = encoded;
  document.getElementById("ratio").textContent = `${ratio}% smaller file size 🌍`;
});

// --- Huffman logic below ---

function getFrequencies(text) {
  const freq = {};
  for (let ch of text) freq[ch] = (freq[ch] || 0) + 1;
  return freq;
}

function buildHuffmanTree(freq) {
  let nodes = Object.entries(freq).map(([char, f]) => ({ char, f }));
  while (nodes.length > 1) {
    nodes.sort((a, b) => a.f - b.f);
    const [left, right] = nodes.splice(0, 2);
    nodes.push({ f: left.f + right.f, left, right });
  }
  return nodes[0];
}

function generateCodes(node, prefix = "", codes = {}) {
  if (node.char) {
    codes[node.char] = prefix || "0"; // handle single-char case
  } else {
    generateCodes(node.left, prefix + "0", codes);
    generateCodes(node.right, prefix + "1", codes);
  }
  return codes;
}

function encodeText(text, codes) {
  return text.split("").map(ch => codes[ch]).join("");
}
