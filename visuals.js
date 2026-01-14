const SVG_NS = "http://www.w3.org/2000/svg";

export class MindMapRenderer {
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

        // Random slight offset for "floating" feel eventually, but for now fixed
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
