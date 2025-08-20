
const gradients = [
    // Interactive cursor-based backgrounds
    "interactive-radial",
    "interactive-conic",
    "interactive-gradient-shift",
    "interactive-rainbow",
    "interactive-spiral",
    "interactive-fading-circles",
    "interactive-moving-stripes",
    "interactive-pulse",
    "interactive-waves",
    "interactive-shimmer",
    "interactive-color-rotate",
    "interactive-radial-glow",
    "interactive-diagonal",
    "interactive-concentric",
    "interactive-vortex",
    "interactive-zoom",
    "interactive-stripes",
    "interactive-glow",
    "interactive-gradient-wave",
    "interactive-conic-wave",
    "interactive-aurora",

    // Static gradients
    "linear-gradient(45deg, #ff9a9e, #fad0c4)",
    "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
    "linear-gradient(45deg, #fbc2eb, #a6c1ee)",
    "linear-gradient(135deg, #fdcbf1, #e6dee9)",
    "linear-gradient(45deg, #fddb92, #d1fdff)",
    "linear-gradient(135deg, #a8edea, #fed6e3)",
    "linear-gradient(45deg, #f9f9f9, #e0e0e0)",
    "linear-gradient(135deg, #84fab0, #8fd3f4)",
    "linear-gradient(45deg, #fccb90, #d57eeb)",
    "linear-gradient(135deg, #cfd9df, #e2ebf0)",
    "linear-gradient(45deg, #ffecd2, #fcb69f)",
    "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
    "linear-gradient(45deg, #d299c2, #fef9d7)",
    "linear-gradient(135deg, #fbc2eb, #a6c1ee)",
    "linear-gradient(45deg, #a6c0fe, #f68084)",
    "linear-gradient(135deg, #fccb90, #d57eeb)",
    "linear-gradient(45deg, #ffdde1, #ee9ca7)",
    "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
    "linear-gradient(45deg, #ff9a9e, #fad0c4)",
    "linear-gradient(135deg, #f6d365, #fda085)",
    "linear-gradient(45deg, #fbc2eb, #a6c1ee)",
    "linear-gradient(135deg, #84fab0, #8fd3f4)",
    "linear-gradient(45deg, #cfd9df, #e2ebf0)",
    "linear-gradient(135deg, #ffecd2, #fcb69f)",
    "linear-gradient(45deg, #d299c2, #fef9d7)",
    "linear-gradient(135deg, #a6c0fe, #f68084)",
    "linear-gradient(45deg, #fccb90, #d57eeb)",
    "linear-gradient(135deg, #ffdde1, #ee9ca7)",
    "linear-gradient(45deg, #f6d365, #fda085)",
    "linear-gradient(135deg, #ff9a9e, #fad0c4)",
    "linear-gradient(45deg, #89f7fe, #66a6ff)",
    "linear-gradient(135deg, #fbc2eb, #fedaec)",
    "linear-gradient(45deg, #e0c3fc, #8ec5fc)",
    "linear-gradient(135deg, #f093fb, #f5576c)",
    "linear-gradient(45deg, #5ee7df, #b490ca)",
    "linear-gradient(135deg, #c3a6ff, #ffe7e7)",
    "linear-gradient(45deg, #89f7fe, #66a6ff)",
    "linear-gradient(135deg, #fbc2eb, #a6c1ee)",
    "linear-gradient(45deg, #a1c4fd, #c2e9fb)",
    "linear-gradient(135deg, #fccb90, #d57eeb)",
    "repeating-linear-gradient(45deg, #ff9a9e, #ff9a9e 20px, #fad0c4 20px, #fad0c4 40px)",
    "conic-gradient(from 0deg, #ff9a9e, #fad0c4, #a1c4fd, #c2e9fb, #ff9a9e)",
    "radial-gradient(circle at 50% 50%, #fbc2eb, #a6c1ee)",
    "radial-gradient(circle at 30% 30%, #fddb92, #d1fdff, #a8edea)",
    "repeating-radial-gradient(circle at center, #84fab0, #8fd3f4 10px, #fccb90 10px, #d57eeb 20px)",
    "linear-gradient(270deg, #ffecd2, #fcb69f, #f6d365, #fda085)",
    "linear-gradient(-45deg, #d299c2, #fef9d7, #a6c0fe, #f68084)",
    "conic-gradient(from 90deg at 50% 50%, #ffdde1, #ee9ca7, #ff9a9e, #fad0c4)",
    "radial-gradient(circle at 70% 70%, #89f7fe, #66a6ff, #fbc2eb, #fedaec)"
];


const backgroundArea = document.getElementById('backgroundArea');
const prevBtn = document.getElementById('prevBg');
const nextBtn = document.getElementById('nextBg');
const downloadBtn = document.getElementById('downloadBg');

let mouseX = 0;
let mouseY = 0;



let currentIndex = 0;
backgroundArea.style.background = gradients[currentIndex];

// Next background
nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % gradients.length;
    backgroundArea.style.background = gradients[currentIndex];
});

// Previous background
prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + gradients.length) % gradients.length;
    backgroundArea.style.background = gradients[currentIndex];
});

// Download background as PNG
downloadBtn.addEventListener('click', () => {
    const canvas = document.createElement('canvas');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    const colors = gradients[currentIndex].match(/#([0-9a-f]{3,6})/gi) || ["#ffffff", "#000000"];
    grad.addColorStop(0, colors[0]);
    grad.addColorStop(1, colors[1]);

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const link = document.createElement('a');
    link.download = 'background.png';
    link.href = canvas.toDataURL();
    link.click();
});

// Track mouse position for interactive backgrounds
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (gradients[currentIndex].includes('interactive')) {
        updateInteractiveBg();
    }
});

// Single interactive update function
function updateInteractiveBg() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const xPercent = mouseX / width;
    const yPercent = mouseY / height;
    const angle = xPercent * 360;

    switch (gradients[currentIndex]) {
        case "interactive-radial":
            backgroundArea.style.background = `radial-gradient(circle at ${xPercent * 100}% ${yPercent * 100}%, #ff9a9e, #fad0c4, #a1c4fd)`;
            break;

        case "interactive-conic":
            backgroundArea.style.background = `conic-gradient(from ${angle}deg, #ff9a9e, #fad0c4, #a1c4fd, #c2e9fb)`;
            break;

        case "interactive-gradient-shift":
            backgroundArea.style.background = `linear-gradient(${angle}deg, #fbc2eb, #a6c1ee, #84fab0, #8fd3f4)`;
            break;

        // New interactive backgrounds
        case "interactive-rainbow":
            backgroundArea.style.background = `linear-gradient(${angle}deg, red, orange, yellow, green, blue, indigo, violet)`;
            break;

        case "interactive-spiral":
            backgroundArea.style.background = `radial-gradient(circle at ${xPercent * 100}% ${yPercent * 100}%, #ff9a9e 0%, #fad0c4 25%, #a1c4fd 50%, #c2e9fb 75%, #84fab0 100%)`;
            break;

        case "interactive-fading-circles":
            backgroundArea.style.background = `radial-gradient(circle at ${xPercent * 100}% ${yPercent * 100}%, #fbc2eb 0%, transparent 70%)`;
            break;

        case "interactive-moving-stripes":
            backgroundArea.style.background = `repeating-linear-gradient(${angle}deg, #ff9a9e, #ff9a9e 10px, #fad0c4 10px, #fad0c4 20px)`;
            break;

        case "interactive-pulse":
            const size = 30 + xPercent * 70;
            backgroundArea.style.background = `radial-gradient(circle at ${xPercent * 100}% ${yPercent * 100}%, #f6d365 ${size}%, #fda085 ${size + 20}%)`;
            break;

        case "interactive-waves":
            backgroundArea.style.background = `linear-gradient(${angle}deg, #84fab0 0%, #8fd3f4 50%, #fccb90 100%)`;
            break;

        case "interactive-shimmer":
            backgroundArea.style.background = `linear-gradient(${angle}deg, #fff 0%, #fbc2eb 50%, #a6c1ee 100%)`;
            break;

        case "interactive-color-rotate":
            backgroundArea.style.background = `linear-gradient(${angle}deg, #ff9a9e, #f6d365, #84fab0, #8fd3f4, #fccb90)`;
            break;

        case "interactive-radial-glow":
            backgroundArea.style.background = `radial-gradient(circle at ${xPercent * 100}% ${yPercent * 100}%, #ff9a9e, #fad0c4 50%, #c2e9fb 100%)`;
            break;

        case "interactive-diagonal":
            backgroundArea.style.background = `linear-gradient(${angle}deg, #fbc2eb, #a6c1ee, #84fab0)`;
            break;

        case "interactive-concentric":
            const r = 10 + xPercent * 50;
            backgroundArea.style.background = `radial-gradient(circle at ${xPercent * 100}% ${yPercent * 100}%, #ff9a9e ${r}%, #fad0c4 ${r + 20}%, #a1c4fd ${r + 40}%)`;
            break;

        case "interactive-vortex":
            backgroundArea.style.background = `conic-gradient(from ${angle}deg at ${xPercent * 100}% ${yPercent * 100}%, #ff9a9e, #fad0c4, #a1c4fd)`;
            break;

        case "interactive-zoom":
            const zoom = 50 + xPercent * 50;
            backgroundArea.style.background = `radial-gradient(circle at ${xPercent * 100}% ${yPercent * 100}%, #fbc2eb 0%, #a6c1ee ${zoom}%, #84fab0 100%)`;
            break;

        case "interactive-stripes":
            backgroundArea.style.background = `repeating-linear-gradient(${angle}deg, #ff9a9e, #ff9a9e 15px, #fad0c4 15px, #fad0c4 30px)`;
            break;

        case "interactive-glow":
            backgroundArea.style.background = `radial-gradient(circle at ${xPercent * 100}% ${yPercent * 100}%, #fff 0%, #ff9a9e 60%, #fad0c4 100%)`;
            break;

        case "interactive-gradient-wave":
            backgroundArea.style.background = `linear-gradient(${angle}deg, #f6d365 0%, #fda085 50%, #84fab0 100%)`;
            break;

        case "interactive-conic-wave":
            backgroundArea.style.background = `conic-gradient(from ${angle}deg, #ff9a9e, #fad0c4, #f6d365, #84fab0, #8fd3f4)`;
            break;

        case "interactive-aurora":
            backgroundArea.style.background = `radial-gradient(circle at ${xPercent * 100}% ${yPercent * 100}%, #ff9a9e, #f6d365, #84fab0, #8fd3f4)`;
            break;

        default:
            // fallback static gradient
            backgroundArea.style.background = gradients[currentIndex];
            break;
    }
}

