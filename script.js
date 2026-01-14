const SVG_NS = "http://www.w3.org/2000/svg";

/* --- 1. Visuals Module --- */
class MindMapRenderer {
    constructor(nodesContainerId, connectionsContainerId) {
        this.nodesContainer = document.getElementById(nodesContainerId);
        this.svgContainer = document.getElementById(connectionsContainerId);
        this.width = window.innerWidth;
        this.height = window.innerHeight;
    }

    createNode(x, y, text, type = 'default', delay = 0) {
        const node = document.createElement('div');
        node.classList.add('node', `node-${type}`);
        node.innerText = text;

        // Random slight offset for "floating" feel eventually
        node.style.left = `${x}px`;
        node.style.top = `${y}px`;
        node.style.animationDelay = `${delay}ms`;

        this.nodesContainer.appendChild(node);
        return node;
    }

    drawConnection(x1, y1, x2, y2, color = '#ffffff', delay = 0) {
        const line = document.createElementNS(SVG_NS, 'line');
        line.setAttribute('x1', x1);
        line.setAttribute('y1', y1);
        line.setAttribute('x2', x2);
        line.setAttribute('y2', y2);
        line.setAttribute('stroke', color);
        line.setAttribute('stroke-width', '2');
        line.setAttribute('stroke-opacity', '0.6');
        line.classList.add('connection-line');

        // Calculate length for the dashoffset animation
        const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
        line.style.strokeDasharray = length;
        line.style.strokeDashoffset = length;
        line.style.animationDelay = `${delay}ms`;

        this.svgContainer.appendChild(line);
    }

    clear() {
        this.nodesContainer.innerHTML = '';
        this.svgContainer.innerHTML = '';
    }
}

/* --- 2. Advanced Logic Module --- */

// A) The "Big Dictionary" Interface
class DictionaryGraph {
    constructor() {
        // We reference the global BIG_DICTIONARY loaded from database.js
        this.data = typeof BIG_DICTIONARY !== 'undefined' ? BIG_DICTIONARY : {};
        this.aliases = typeof ALIASES !== 'undefined' ? ALIASES : {};
    }

    resolveTopic(rawTopic) {
        const lower = rawTopic.toLowerCase().trim();
        // Check exact match
        if (this.data[lower]) return lower;

        // Check aliases
        if (this.aliases[lower]) return this.aliases[lower];

        // Check partial match
        for (const key of Object.keys(this.data)) {
            if (lower.includes(key) || key.includes(lower)) return key;
        }

        return null; // Not found in dictionary
    }

    getSuggestions(topicKey, depth, mood) {
        if (!topicKey || !this.data[topicKey]) {
            return this.getFallbackSuggestions(depth);
        }

        const entry = this.data[topicKey];
        // Get items for current depth
        // If depth > 2, we cycle back or mix 2 (max depth in DB is 2)
        const safeDepth = Math.min(depth, 2);

        let pool = entry.levels[safeDepth] || [];

        // Return random subset
        return pool.sort(() => 0.5 - Math.random()).slice(0, 6);
    }

    getFallbackSuggestions(depth) {
        // Fallback for unknown words
        if (depth === 0) return ["Szukaj wiedzy", "Analizuj", "Pytaj", "Eksperymentuj", "Planuj"];
        if (depth === 1) return ["Strategia", "Fundamenty", "Ryzyko", "Wizja", "Zasoby"];
        return ["Sens", "Cel", "Dziedzictwo", "Prawda", "Istota"];
    }

    getAnalysisType(topicKey) {
        if (!topicKey || !this.data[topicKey]) return "GENERIC";
        const tags = this.data[topicKey].tags;
        if (tags.includes('emotion')) return "THERAPIST";
        if (tags.includes('tech')) return "ENGINEER";
        if (tags.includes('sport') || tags.includes('growth')) return "COACH";
        return "HYBRID";
    }
}

// B) Hybrid Layout Engine with Depth & Quests
class HybridEngine {
    constructor() {
        this.dictionary = new DictionaryGraph();
        this.depth = 0;
        this.backgrounds = ['bg-nebula', 'bg-void', 'bg-glass', 'bg-fire', 'bg-matrix'];
        this.usedWords = new Set(); // 1. Fix: Anti-Repetition Memory
    }

    setDepth(d) {
        this.depth = d;
        if (d === 0) this.usedWords.clear(); // Reset on new search
    }

    getRandomBackground() {
        return this.backgrounds[Math.floor(Math.random() * this.backgrounds.length)];
    }

    generateMapData(rawTopic) {
        const topicKey = this.dictionary.resolveTopic(rawTopic);
        const displayTopic = topicKey ? rawTopic : rawTopic;

        // 1. Fix: Filter duplicates
        let suggestions = this.dictionary.getSuggestions(topicKey, this.depth, null);
        suggestions = suggestions.filter(w => !this.usedWords.has(w));

        // If we ran out of words, allow repeats but try to be smart (fallback)
        if (suggestions.length < 3) {
            const allSuggestions = this.dictionary.getSuggestions(topicKey, this.depth, null);
            suggestions = allSuggestions; // Fallback to allow repeats if starving
        }

        // Mark new words as used
        suggestions.forEach(w => this.usedWords.add(w));

        const type = this.dictionary.getAnalysisType(topicKey);

        // Center
        const center = {
            id: 'center',
            text: displayTopic,
            type: 'center',
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
        };

        const nodes = [center];
        const connections = [];

        suggestions.forEach((text, i) => {
            const angle = (i / suggestions.length) * 2 * Math.PI + (Math.random() * 0.5);
            // Infinite expansion: deeper = further, but limit max screen chaos
            const distance = 200 + (Math.min(this.depth, 5) * 40) + Math.random() * 150;

            let x = center.x + Math.cos(angle) * distance;
            let y = center.y + Math.sin(angle) * distance;

            // Clamp to screen bounds (padding 50px)
            const margin = 50;
            const maxX = window.innerWidth - margin;
            const maxY = window.innerHeight - margin;

            x = Math.max(margin, Math.min(x, maxX));
            y = Math.max(margin, Math.min(y, maxY));



            // Color Logic
            let color = `hsl(${Math.random() * 360}, 70%, 60%)`;
            if (this.depth > 3) color = `hsl(${Math.random() * 360}, 100%, 80%)`; // High energy

            // Golden Node Chance (Normal Mode)
            let nodeType = 'child';
            if (this.depth >= 3 && Math.random() > 0.6) {
                nodeType = 'gold';
                color = '#ffd700';
            }

            nodes.push({
                id: `node_${i}`,
                text: text,
                type: nodeType,
                color: color,
                x: x,
                y: y
            });

            connections.push({
                from: center,
                to: { x, y },
                color: color
            });
        });

        // Abstract sub-nodes (Safety check added)
        if (this.depth > 0 && nodes.length > 2) {
            const parent = nodes[1];
            const subX = parent.x + 80;
            const subY = parent.y + 80;

            nodes.push({
                id: `node_sub_1`,
                text: this.depth % 2 === 0 ? "Idea" : "Cel",
                type: 'child',
                color: parent.color,
                x: subX,
                y: subY
            });
            connections.push({ from: parent, to: { x: subX, y: subY }, color: parent.color });
        }

        return { nodes, connections, analysisType: `${type}_L${this.depth}` };
    }
}

/* --- 3. Main Controller --- */
document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const searchContainer = document.getElementById('search-container');
    const canvasContainer = document.getElementById('canvas-container');
    const deepBtn = document.getElementById('deep-btn');
    const searchInput = document.getElementById('search-input');

    // Modules
    const renderer = new MindMapRenderer('nodes-layer', 'connections-layer');
    const engine = new HybridEngine();

    // State
    let currentTopic = '';
    let currentDepth = 0;

    // --- Interaction Logic ---

    // 0. Auto-Focus
    if (searchInput) {
        searchInput.focus();
    }

    // 1. Search Logic
    if (searchInput) {
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const query = searchInput.value.trim();
                if (query) {
                    // UX Improvement: Instant Feedback
                    searchContainer.classList.add('pulse-search');
                    searchInput.value = `Analizuję: ${query}...`;

                    currentTopic = query;
                    currentDepth = 0;
                    engine.setDepth(0);
                    startThinkingProcess(currentTopic);
                }
            }
        });
    }

    // 2. Deep Button Logic (Infinite)
    if (deepBtn) {
        deepBtn.addEventListener('click', (e) => {
            createButtonExplosion(e.clientX, e.clientY);
            deepBtn.classList.add('hidden');
            startBigBangTransition();
        });
    }

    // 3. Fix: Global Click Listener for robustness
    document.addEventListener('click', (e) => {
        const target = e.target.closest('.node-gold');
        if (target) {
            revealQuote(target);
        }
    });

    function createButtonExplosion(x, y) {
        for (let i = 0; i < 30; i++) {
            const p = document.createElement('div');
            p.classList.add('particle');
            p.style.background = Math.random() > 0.5 ? '#00b4d8' : '#7b2cbf';
            p.style.width = Math.random() * 8 + 4 + 'px';
            p.style.height = p.style.width;
            p.style.left = x + 'px';
            p.style.top = y + 'px';

            const angle = Math.random() * Math.PI * 2;
            const dist = Math.random() * 150 + 50;
            const tx = Math.cos(angle) * dist + 'px';
            const ty = Math.sin(angle) * dist + 'px';
            p.style.setProperty('--tx', tx);
            p.style.setProperty('--ty', ty);
            document.body.appendChild(p);
            setTimeout(() => p.remove(), 1000);
        }
    }

    function startBigBangTransition() {
        console.log("BIG BANG -> Depth: " + (currentDepth + 1));

        // Implosion
        const nodes = document.querySelectorAll('.node');
        nodes.forEach(n => n.classList.add('imploding'));

        const svg = document.getElementById('connections-layer');
        svg.style.transition = 'opacity 1s';
        svg.style.opacity = '0';

        // Change Background
        const newBg = engine.getRandomBackground();
        const oldBg = document.body.className;
        // Fade transition for bg
        document.body.className = ''; // Clear all
        document.body.classList.add(newBg);

        setTimeout(() => {
            currentDepth++;
            engine.setDepth(currentDepth);

            renderer.clear();
            svg.style.opacity = '1';

            generateAndRenderMap(currentTopic);
            // Show Deep button again
            setTimeout(() => {
                deepBtn.classList.remove('hidden');
            }, 2000);
        }, 1200);
    }

    function startThinkingProcess(topic) {
        searchContainer.classList.add('disperse');
        searchInput.disabled = true;
        deepBtn.classList.add('hidden');

        setTimeout(() => {
            canvasContainer.classList.remove('hidden');
            generateAndRenderMap(topic);
            setTimeout(() => { deepBtn.classList.remove('hidden'); }, 1000);
        }, 1500);
    }

    function generateAndRenderMap(topic) {
        const data = engine.generateMapData(topic);

        // Render Center
        const center = data.nodes[0];
        renderer.createNode(center.x, center.y, center.text, 'center', 0);

        // Render Others
        let delay = 300;
        // 2. Fix: Render nodes first, keeping track of valid ones
        const renderedNodes = [];

        // Skip center (index 0) loop for nodes
        // We render nodes AND connections more carefully
        for (let i = 1; i < data.nodes.length; i++) {
            const node = data.nodes[i];
            const createdNode = renderer.createNode(node.x, node.y, node.text, node.type, delay + 100);

            // If node was created successfully, track it
            if (createdNode) {
                renderedNodes.push({ index: i, element: createdNode, data: node });
            }
            delay += 100;
        }

        // Draw connections only if endpoints exist
        // Note: Logic assumes connections correspond to nodes 1..N connecting to center or parent
        // We will just iterate data.connections which was built in generateMapData
        data.connections.forEach((conn, index) => {
            // Validate coordinates
            if (conn.from && conn.to &&
                !isNaN(conn.from.x) && !isNaN(conn.from.y) &&
                !isNaN(conn.to.x) && !isNaN(conn.to.y)) {

                renderer.drawConnection(conn.from.x, conn.from.y, conn.to.x, conn.to.y, conn.color, 300 + (index * 100));
            }
        });
    }

    function revealQuote(targetNode) {
        console.log("REVEAL QUOTE TRIGGERED for:", targetNode);
        try {
            // Safety 1: Check Database
            if (typeof BIG_DICTIONARY === 'undefined') {
                console.error("BIG_DICTIONARY missing!");
            } else {
                console.log("Database OK.");
            }

            // Context-Aware Thoughts
            let quoteText = "Myśl jest cieniem czynu.";
            let quoteAuthor = "Demokryt";

            // Try to find thoughts in dictionary based on node text (simple matching)
            const nodeText = targetNode.innerText.toLowerCase().trim();
            console.log("Searching thought for:", nodeText);

            if (typeof BIG_DICTIONARY !== 'undefined') {
                let foundKey = Object.keys(BIG_DICTIONARY).find(k => nodeText.includes(k) || k.includes(nodeText));

                // Also check aliases
                if (!foundKey && typeof ALIASES !== 'undefined') {
                    foundKey = Object.keys(ALIASES).find(k => nodeText.includes(k));
                    if (foundKey) foundKey = ALIASES[foundKey];
                }

                console.log("Found Key:", foundKey);

                if (foundKey && BIG_DICTIONARY[foundKey] && BIG_DICTIONARY[foundKey].thoughts) {
                    const thoughts = BIG_DICTIONARY[foundKey].thoughts;
                    if (thoughts.length > 0) {
                        quoteText = thoughts[Math.floor(Math.random() * thoughts.length)];
                        quoteAuthor = foundKey.charAt(0).toUpperCase() + foundKey.slice(1);
                        console.log("Found specific thought:", quoteText);
                    }
                }
            }

            // Fallback to random global quote if needed
            if (quoteText === "Myśl jest cieniem czynu." && typeof QUOTES !== 'undefined' && QUOTES.length > 0) {
                const q = QUOTES[Math.floor(Math.random() * QUOTES.length)];
                quoteText = q.text;
                quoteAuthor = q.author;
                console.log("Fallback to global quote:", quoteText);
            }

            // Get target coordinates
            const rect = targetNode.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            console.log("Origin coordinates:", x, y);

            // Create Quote Node nearby
            const margin = 100;
            let qX = x + (Math.random() > 0.5 ? 150 : -150);
            let qY = y + (Math.random() > 0.5 ? 100 : -100);

            qX = Math.max(margin, Math.min(qX, window.innerWidth - margin));
            qY = Math.max(margin, Math.min(qY, window.innerHeight - margin));
            console.log("Quote coordinates:", qX, qY);

            // Draw Line to Quote
            console.log("Drawing connection...");
            renderer.drawConnection(x, y, qX, qY, '#ffd700', 0);

            // Create HTML Element
            console.log("Creating text element...");
            const qNode = document.createElement('div');
            qNode.classList.add('node-quote');
            qNode.innerHTML = `"${quoteText}"<span class="quote-author">${quoteAuthor}</span>`;
            qNode.style.left = qX + 'px';
            qNode.style.top = qY + 'px';
            qNode.style.position = 'absolute';
            qNode.style.transform = 'translate(-50%, -50%)';
            qNode.style.zIndex = "1000";

            const layer = document.getElementById('nodes-layer');
            if (layer) {
                layer.appendChild(qNode);
                console.log("Quote appended to DOM.");
            } else {
                console.error("Nodes layer missing!");
                document.body.appendChild(qNode); // Last resort
            }

        } catch (err) {
            console.error("Reveal Error:", err);
            alert("Błąd myśli: " + err.message);
        }
    }
});
