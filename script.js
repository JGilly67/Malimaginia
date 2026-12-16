import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';
const scene = new THREE.Scene();
console.log(scene);
const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.z = 6.4;
const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
});
const container = document.getElementById("blob-container");
container.appendChild(renderer.domElement);
renderer.setSize(container.clientWidth, container.clientHeight);

camera.aspect = container.clientWidth / container.clientHeight;
camera.updateProjectionMatrix();
const resizeObserver = new ResizeObserver(() => {

    const width = container.clientWidth;
    const height = container.clientHeight;

    if (width === 0 || height === 0)
        return;

    renderer.setSize(width, height, false);

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

});

resizeObserver.observe(container);
const geometry = new THREE.SphereGeometry(1, 96, 96)
const positionAttribute = geometry.attributes.position;
console.log(positionAttribute);
const positions = positionAttribute.array;
const lumpStrength1 = 0.01 + Math.random() * 0.02;
const lumpStrength2 = 0.03 + Math.random() * 0.04;
const lumpStrength3 = 0.04 + Math.random() * 0.04;
const phase1 = Math.random() * Math.PI * 2;
const phase2 = Math.random() * Math.PI * 2;
const phase3 = Math.random() * Math.PI * 2;

console.log(positions);
for (let i = 0; i < positions.length; i += 3) {

    const x = positions[i];
    const y = positions[i + 1];
    const z = positions[i + 2];
const wave1 = Math.sin(x * 4 + y * 2 + phase1) * lumpStrength1;
const wave2 = Math.sin(y * 5 + z * 3 + phase2) * lumpStrength2;
const wave3 = Math.sin(z * 4 + x * 3 + phase3) * lumpStrength3;

const lump = 1 + wave1 + wave2 + wave3;
positions[i] = x * lump;
positions[i + 1] = y * lump;
positions[i + 2] = z * lump;
}
positionAttribute.needsUpdate = true;
geometry.computeVertexNormals();
const basePositions = positions.slice();
const material = new THREE.MeshStandardMaterial({
    color: 0xf5f0e8,
    roughness: 0.65,
    metalness: 0.0
});
const badMesh = new THREE.Mesh(geometry, material);
scene.add(badMesh);
const redGhostMaterial = new THREE.MeshBasicMaterial({
    color: 0xdc2d3c,
    transparent: true,
    opacity: 0,
    depthWrite: false
});

const blueGhostMaterial = new THREE.MeshBasicMaterial({
    color: 0x2d82e6,
    transparent: true,
    opacity: 0,
    depthWrite: false
});

const redGhost = new THREE.Mesh(geometry, redGhostMaterial);
const blueGhost = new THREE.Mesh(geometry, blueGhostMaterial);

scene.add(redGhost);
scene.add(blueGhost);



const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);

scene.add(ambientLight);
const mainLight = new THREE.DirectionalLight(0xffffff, 2);

mainLight.position.set(3, 4, 5);

scene.add(mainLight);
const blueLight = new THREE.DirectionalLight(0x58baff, 2);

blueLight.position.set(-4, 2, 2);

scene.add(blueLight);
const redLight = new THREE.DirectionalLight(0xff4545, 0.15);

redLight.position.set(4, 1, 2);

scene.add(redLight);
const swimSpeed1 = 0.4 + Math.random() * 0.5;
const swimSpeed2 = 0.2 + Math.random() * 0.4;
function colorToCss(color) {
    return `#${color.getHexString()}`;
}
function randomDirection() {

    const direction = new THREE.Vector3(
        Math.random() * 2 - 1,
        Math.random() * 2 - 1,
        Math.random() * 2 - 1
    );

    return direction.normalize();

}
function randomSeparatedDirection(existingSpikes, minDistance = 0.42) {

    for (let attempt = 0; attempt < 50; attempt++) {

        const candidate = randomDirection();

        let tooClose = false;

        for (const spike of existingSpikes) {
            if (candidate.distanceTo(spike.direction) < minDistance) {
                tooClose = true;
                break;
            }
        }

        if (!tooClose) {
            return candidate;
        }

    }

    return randomDirection();

}
const spikeDirections = [];

for (let i = 0; i < 10; i++) {

    spikeDirections.push({
        sudden: Math.random() < 0.45,
emergeAt: 0.15 + Math.random() * 0.65,
    direction: randomSeparatedDirection(spikeDirections),
    length: 0.3 + Math.random() * 1.2,
    thickness: 0.06 + Math.random() * 0.24,
    driftAmount: 0.025 + Math.random() * 0.1,
    driftSpeed: 0.12 + Math.random() * 0.2,
    pulseSpeed: 0.15 + Math.random() * 0.15,
    phase: Math.random() * Math.PI * 2
});

}
const swimmer1 = {
    position: randomDirection(),
    target: randomDirection(),
    speed: swimSpeed1,
    pause: 0
};

const swimmer2 = {
    position: randomDirection(),
    target: randomDirection(),
    speed: swimSpeed2,
    pause: 0
};


function moveSwimmer(swimmer, deltaTime) {

    // Wait if paused
    if (swimmer.pause > 0) {

        swimmer.pause -= deltaTime;

        return;

    }

    // Move toward destination
    swimmer.position.lerp(
        swimmer.target,
        1 - Math.exp(-swimmer.speed * deltaTime)
    );

    swimmer.position.normalize();

    // Choose a new destination
    if (swimmer.position.distanceTo(swimmer.target) < 0.05) {

        swimmer.target = randomDirection();

        swimmer.speed = 0.25 + Math.random() * 0.65;

        // Occasionally pause
        if (Math.random() < 0.25) {

            swimmer.pause = 0.5 + Math.random() * 2.5;

        }

    }

}
const calmColor = new THREE.Color(0xf5f0e8);
const distortedColor = new THREE.Color(0x45424a);
const calmPageBackground = new THREE.Color(0xf4ecda);
const darkPageBackground = new THREE.Color(0x181411);

const calmPageText = new THREE.Color(0x514943);
const darkPageText = new THREE.Color(0xe1d5ca);

const calmPageMuted = new THREE.Color(0x8f8275);
const darkPageMuted = new THREE.Color(0xb7ab9f);

const calmPageBorder = new THREE.Color(0xaea18f);
const darkPageBorder = new THREE.Color(0x6c6259);

const tempBackgroundColor = new THREE.Color();
const tempTextColor = new THREE.Color();
const tempMutedColor = new THREE.Color();
const tempBorderColor = new THREE.Color();
let intensity = 0;
let nextTwitch = 0;

const twitchStart = 0.65;

const buildupStart = 10;
const buildupDuration = 120;

let breathPhase = 0;

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

let secretTriggered = false;

let audioContext = null;
let masterGain = null;
let journalAmbienceGain = null;
let soundEnabled = true;
let droneOscillator = null;
let droneGain = null;
let harmonyOscillator = null;
let harmonyGain = null;
let noiseSource = null;
let noiseGain = null;
let noiseFilter = null;
let dronePan = null;
let harmonyPan = null;
let noisePan = null;

const noisePhase = Math.random() * Math.PI * 2;

const harmonyPhase = Math.random() * Math.PI * 2;
let hasEntered = false;

let startTime = performance.now();

const entranceMessages = [
    "everything is normal.",
    "nothing has changed.",
    "you are here.",
    "it's okay.",
    "there is nothing wrong.",
    "this feels familiar.",
    "nothing is missing.",
    "everything is fine.",
    "what is this",
    "who am i"
];
let lastTime = startTime;
let journalPauseStarted = null;

function animate() {

    requestAnimationFrame(animate);
    if (journalPauseStarted !== null)
    return;
   

    // Elapsed time
    const now = performance.now();

    const time = hasEntered
    ? (now - startTime) / 1000
    : 0;

        const deltaTime = Math.min((now - lastTime) / 1000, 0.05);

lastTime = now;
const rawProgress = Math.min(
    Math.max((time - buildupStart) / buildupDuration, 0),
    1
);

intensity = rawProgress * rawProgress * (3 - 2 * rawProgress);
    // Breathing
   const breathSpeed = 2 + intensity * 2.5;
const breathStrength = 0.025 + intensity * 0.01;

breathPhase += deltaTime * breathSpeed;

const breath = 1 + Math.sin(breathPhase) * breathStrength;

    badMesh.scale.set(breath, breath, breath);

material.color.lerpColors(calmColor, distortedColor, intensity);

if (intensity >= twitchStart && time >= nextTwitch) {

    const twitchStrength = intensity * 0.8;

    badMesh.rotation.set(
        (Math.random() * 2 - 1) * twitchStrength,
        (Math.random() * 2 - 1) * twitchStrength,
        (Math.random() * 2 - 1) * twitchStrength
    );
const positionStrength = intensity * 0.12;

badMesh.position.set(
    (Math.random() * 2 - 1) * positionStrength,
    (Math.random() * 2 - 1) * positionStrength,
    (Math.random() * 2 - 1) * positionStrength
);
    const twitchProgress = THREE.MathUtils.clamp(
    (intensity - twitchStart) / (1 - twitchStart),
    0,
    1
);

const twitchDelay = THREE.MathUtils.lerp(7.3, 1.9, twitchProgress);

nextTwitch = time + twitchDelay * (0.5 + Math.random());
if (audioContext !== null && soundEnabled && !secretTriggered) {

   const audioNow = audioContext.currentTime;

playTwitchSound();

masterGain.gain.cancelScheduledValues(audioNow);

masterGain.gain.setTargetAtTime(
    0, audioNow + 0.09, 0.005
);

masterGain.gain.setTargetAtTime(
    0.4, audioNow + 0.21, 0.015

);

}

}

tempBackgroundColor.lerpColors(calmPageBackground, darkPageBackground, intensity);
const brightness =
    tempBackgroundColor.r * 0.2126 +
    tempBackgroundColor.g * 0.7152 +
    tempBackgroundColor.b * 0.0722;

const darkBackground = brightness < 0.179;

const textProgress = THREE.MathUtils.smoothstep(
    brightness, 0.10, 0.26
);

tempTextColor.lerpColors(
    darkPageText,
    calmPageText,
    textProgress
);
tempMutedColor.copy(tempTextColor);
const shadowStrength = Math.sin(textProgress * Math.PI) * 0.65;

document.documentElement.style.setProperty(
    '--text-shadow',
    `rgba(0, 0, 0, ${shadowStrength})`
);
tempBorderColor.lerpColors(calmPageBorder, darkPageBorder, intensity);

document.documentElement.style.setProperty('--background', colorToCss(tempBackgroundColor));
document.documentElement.style.setProperty('--text', colorToCss(tempTextColor));
document.documentElement.style.setProperty('--muted', colorToCss(tempMutedColor));
document.documentElement.style.setProperty('--border', colorToCss(tempBorderColor));

const splitProgress = THREE.MathUtils.smoothstep(
    intensity, 0.25, 1
);

const splitDistance = splitProgress * 4;
const redX = Math.sin(time * 0.315) * splitDistance;
const redY = Math.cos(time * 0.224) * splitDistance;

const blueX = Math.cos(time * 0.266) * splitDistance;
const blueY = Math.sin(time * 0.189) * splitDistance;
const pageStyle = document.documentElement.style;

pageStyle.setProperty('--red-x', `${redX}px`);
pageStyle.setProperty('--red-y', `${redY}px`);

pageStyle.setProperty('--blue-x', `${blueX}px`);
pageStyle.setProperty('--blue-y', `${blueY}px`);

pageStyle.setProperty('--red-color', `rgba(220, 45, 60, ${splitProgress * 0.65})`);
pageStyle.setProperty('--blue-color', `rgba(45, 130, 230, ${splitProgress * 0.65})`);

redLight.intensity = 0.15 + intensity * 5;
blueLight.intensity = 2 + intensity * 0.25;
ambientLight.intensity = 0.8 - intensity * 0.05;
mainLight.intensity = 2 - intensity * 0.10;
    // Internal swimming position
moveSwimmer(swimmer1, deltaTime);
moveSwimmer(swimmer2, deltaTime);
const swimX = swimmer1.position.x;
const swimY = swimmer1.position.y;
const swimZ = swimmer1.position.z;

const swim2X = swimmer2.position.x;
const swim2Y = swimmer2.position.y;
const swim2Z = swimmer2.position.z;
for (const spike of spikeDirections) {

    spike.animatedDirection = new THREE.Vector3(
        spike.direction.x + Math.sin(time * spike.driftSpeed + spike.phase) * spike.driftAmount,
        spike.direction.y + Math.sin(time * spike.driftSpeed * 0.8 + spike.phase * 1.3) * spike.driftAmount,
        spike.direction.z + Math.cos(time * spike.driftSpeed * 1.1 + spike.phase * 0.7) * spike.driftAmount
    ).normalize();

    spike.animatedLength = spike.length *
        (1 + Math.sin(time * spike.pulseSpeed + spike.phase) * 0.035);

    const growthDuration = spike.sudden ? 0.025 : 0.20;

    const growthProgress = THREE.MathUtils.clamp(
        (intensity - spike.emergeAt) / growthDuration,
        0,
        1
    );

    spike.growth = growthProgress * growthProgress *
        (3 - 2 * growthProgress);

}
    // Surface deformation
    for (let i = 0; i < positions.length; i += 3) {

        const x = basePositions[i];
        const y = basePositions[i + 1];
        const z = basePositions[i + 2];

        const distance = Math.hypot(
            x - swimX,
            y - swimY,
            z - swimZ
        );
        const distance2 = Math.hypot(
            x - swim2X,
            y - swim2Y,
            z - swim2Z
       );

        const bulge1 = Math.exp(-distance * distance * 3) * 0.15;
        const bulge2 = Math.exp(-distance2 * distance2 * 8) * 0.10;

const bulge = bulge1 + bulge2;
const vertexDirection = new THREE.Vector3(x, y, z).normalize();

let spikeAmount = 0;

for (const spike of spikeDirections) {

    if (spike.growth === 0)
        continue;

    const distance = vertexDirection.distanceTo(
        spike.animatedDirection
    );

    const taper = Math.max(
        0, 1 - distance / spike.thickness
    );

    spikeAmount += taper * taper *
        spike.animatedLength * spike.growth;

}
const deformation = 1 + bulge + spikeAmount;
positions[i] = x * deformation;
positions[i + 1] = y * deformation;
positions[i + 2] = z * deformation;

    }

    // Update the mesh
positionAttribute.needsUpdate = true;
geometry.computeVertexNormals();

const ghostProgress = THREE.MathUtils.smoothstep(
    intensity, 0.35, 1
);

const ghostDistance = ghostProgress * 0.75;

redGhost.position.copy(badMesh.position);
blueGhost.position.copy(badMesh.position);
redGhost.position.z -= 2.5;
blueGhost.position.z -= 2.6;

redGhost.rotation.copy(badMesh.rotation);
blueGhost.rotation.copy(badMesh.rotation);

redGhost.scale.copy(badMesh.scale);
blueGhost.scale.copy(badMesh.scale);
redGhost.scale.z = 0.01;
blueGhost.scale.z = 0.01;




redGhost.position.x += Math.sin(time * 0.35) * ghostDistance;
redGhost.position.y += Math.cos(time * 0.35) * ghostDistance;

blueGhost.position.x += Math.sin(time * 0.27 + Math.PI) * ghostDistance;
blueGhost.position.y += Math.cos(time * 0.27 + Math.PI) * ghostDistance;


redGhostMaterial.opacity = ghostProgress * 0.27;
blueGhostMaterial.opacity = ghostProgress * 0.27;

if (audioContext !== null && droneGain !== null) {
const pitchDrift =
    Math.sin(time * 0.35) * 4 +
    Math.sin(time * 0.17) * 3;

droneOscillator.frequency.setTargetAtTime(
    220 + pitchDrift,
    audioContext.currentTime,
    0.2
);
const harmonyProgress = THREE.MathUtils.smoothstep(
    intensity, 0.05, 0.65
);

const harmonyFrequency =
    330 + pitchDrift * 1.5
    - harmonyProgress * 19
    + Math.sin(time * 0.23 + harmonyPhase)
    * harmonyProgress * 5;

harmonyOscillator.frequency.setTargetAtTime(
    harmonyFrequency,
    audioContext.currentTime,
    0.3
);

harmonyGain.gain.setTargetAtTime(
    harmonyProgress * 0.18,
    audioContext.currentTime,
    0.3
);
const noiseProgress = THREE.MathUtils.smoothstep(
    intensity, 0.02, 0.85
);

const noiseBreathing =
    0.7 + Math.sin(time * 0.65 + noisePhase) * 0.3;

noiseFilter.frequency.setTargetAtTime(
    180 + intensity * 420
    + Math.sin(time * 0.25 + noisePhase) * 40,
    audioContext.currentTime,
    0.3
);

const noiseTaper = THREE.MathUtils.lerp(1, 0.6, intensity);

noiseGain.gain.setTargetAtTime(
    noiseProgress * 0.10 * noiseBreathing * noiseTaper,
    audioContext.currentTime,
    0.3
);
const panStrength = THREE.MathUtils.smoothstep(
    intensity, 0.05, 1
);

dronePan.pan.setTargetAtTime(
    Math.sin(time * 0.25) * panStrength * 0.3,
    audioContext.currentTime,
    0.3
);

harmonyPan.pan.setTargetAtTime(
    Math.cos(time * 0.32 + harmonyPhase) * panStrength * 0.7,
    audioContext.currentTime,
    0.3
);

noisePan.pan.setTargetAtTime(
    Math.sin(time * 0.18 + noisePhase) * panStrength * 0.5,
    audioContext.currentTime,
    0.3
);

    const droneProgress = THREE.MathUtils.smoothstep(
    intensity, 0.01, 0.45
);

    droneGain.gain.setTargetAtTime(
        droneProgress * 0.28 * (0.8 + Math.sin(breathPhase) * 0.2),
        audioContext.currentTime,
        0.15
    );

}

// Render the scene
renderer.render(scene, camera);

}
renderer.domElement.addEventListener("click", (event) => {
    if (secretTriggered)
        return;

    const rect = renderer.domElement.getBoundingClientRect();

    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    geometry.computeBoundingSphere();
badMesh.updateMatrixWorld(true);

    const hits = raycaster.intersectObject(badMesh, false);

    if (hits.length > 0) {
        triggerSecretSequence();
    }
});

animate();

const playButton = document.getElementById("play-button");

playButton.addEventListener("click", () => {

    window.open(
        "https://jashgilly.itch.io/malimaginia",
        "_blank",
        "noopener,noreferrer"
    );

});

const updatesButton = document.getElementById("updates-button");
const instagramButton = document.getElementById("instagram-button");

updatesButton.addEventListener("click", () => {

    window.open(
        "https://jashgilly.itch.io/malimaginia/devlog",
        "_blank",
        "noopener,noreferrer"
    );

});

instagramButton.addEventListener("click", () => {

    window.open(
        "https://www.instagram.com/malimaginiaoffical/",
        "_blank",
        "noopener,noreferrer"
    );

});


const feedbackButton = document.getElementById("feedback-button");
const feedbackOverlay = document.getElementById("feedback-overlay");
const feedbackClose = document.getElementById("feedback-close");

feedbackButton.addEventListener("click", () => {
    feedbackOverlay.classList.add("open");
});

feedbackClose.addEventListener("click", () => {
    feedbackOverlay.classList.remove("open");
});

feedbackOverlay.addEventListener("click", (event) => {
    if (event.target === feedbackOverlay) {
        feedbackOverlay.classList.remove("open");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        feedbackOverlay.classList.remove("open");
    }
});

const feedbackForm = document.getElementById("feedback-form");

feedbackForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const status = document.getElementById("feedback-status");
    const submitButton = feedbackForm.querySelector(
        'button[type="submit"]'
    );

    status.textContent = "Sending...";
    submitButton.disabled = true;

    const formData = new FormData(feedbackForm);

    try {

        const response = await fetch(feedbackForm.action, {
            method: "POST",
            body: formData,
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {

            status.textContent =
                "Message received. Thank you for your thoughts.";

            feedbackForm.reset();

        } else if (response.status === 429) {

            status.textContent =
                "Too many submissions. Please try again later.";

        } else {

            status.textContent =
                "Unable to send feedback. Please try again.";

        }

    } catch (error) {

        status.textContent =
            "Connection failed. Please try again.";

    } finally {

        submitButton.disabled = false;

    }

});
const secretOverlay = document.getElementById("secret-overlay");
const secretSmash = document.getElementById("secret-smash");
const secretFlash = document.getElementById("secret-flash");
const secretBlackout = document.getElementById("secret-blackout");
const secretError = document.getElementById("secret-error");
const secretErrorClose = document.getElementById("secret-error-close");
const secretSorry1 = document.getElementById("secret-sorry-1");
const secretSorry2 = document.getElementById("secret-sorry-2");
const secretCrashPage = document.getElementById("secret-crash-page");
const secretReopen = document.getElementById("secret-reopen");
const secretErrorSound = document.getElementById("secret-error-sound");
const secretSmashSound =
    document.getElementById("secret-smash-sound");

const secretGlitchSound =
    document.getElementById("secret-glitch-sound");


function playSecretErrorSound() {
    if (!secretErrorSound)
        return;

    secretErrorSound.currentTime = 0;
    secretErrorSound.play().catch(() => {});
}

function triggerSecretSequence() {
    if (secretTriggered)
        return;

    secretTriggered = true;
    if (masterGain !== null) {

    masterGain.gain.setTargetAtTime(
        0,
        audioContext.currentTime,
        0.02
    );

}
secretSmashSound.play().catch(() => {});
secretGlitchSound.play().catch(() => {});
secretGlitchSound.volume = 0.10;

    secretOverlay.classList.add("active");
    secretSmash.classList.add("visible");
    secretFlash.classList.add("flash");

    

    setTimeout(() => {
        secretError.classList.add("open");
        playSecretErrorSound();
    }, 3500);
}

function rejectSecretClose() {
    playSecretErrorSound();

    secretError.classList.remove("shake");
    void secretError.offsetWidth;
    secretError.classList.add("shake");
}

function showSecretCrashPage() {
    secretSmashSound.pause();
secretSmashSound.currentTime = 0;

secretGlitchSound.pause();
secretGlitchSound.currentTime = 0;

secretErrorSound.pause();
secretErrorSound.currentTime = 0;
    secretError.classList.remove("open");
    secretCrashPage.classList.add("open");
}

secretErrorClose.addEventListener("click", () => {
    rejectSecretClose();
});

secretSorry1.addEventListener("click", () => {
    showSecretCrashPage();
});

secretSorry2.addEventListener("click", () => {
    showSecretCrashPage();
});

secretReopen.addEventListener("click", () => {
    location.reload();
});

function initializeAudio() {

    audioContext = new AudioContext();

    masterGain = audioContext.createGain();
    masterGain.gain.value = 0;
const reverbDuration = 2.5;

const reverbBuffer = audioContext.createBuffer(
    2,
    audioContext.sampleRate * reverbDuration,
    audioContext.sampleRate
);

for (let channel = 0; channel < 2; channel++) {

    const data = reverbBuffer.getChannelData(channel);

    for (let i = 0; i < data.length; i++) {

        const decay = Math.pow(
            1 - i / data.length, 3
        );

        data[i] = (Math.random() * 2 - 1) * decay;

    }

}
const reverb = audioContext.createConvolver();
reverb.buffer = reverbBuffer;

const reverbGain = audioContext.createGain();
reverbGain.gain.value = 0.12;

journalAmbienceGain = audioContext.createGain();
journalAmbienceGain.gain.value = 1;

masterGain.connect(journalAmbienceGain);
journalAmbienceGain.connect(reverb);
reverb.connect(reverbGain);
reverbGain.connect(audioContext.destination);
    journalAmbienceGain.connect(audioContext.destination);

    droneOscillator = audioContext.createOscillator();
    droneOscillator.type = "sine";
    droneOscillator.frequency.value = 220;

    droneGain = audioContext.createGain();
    droneGain.gain.value = 0;

    droneOscillator.connect(droneGain);
    dronePan = audioContext.createStereoPanner();

droneGain.connect(dronePan);
dronePan.connect(masterGain);

    droneOscillator.start();
    harmonyOscillator = audioContext.createOscillator();
harmonyOscillator.type = "sine";
harmonyOscillator.frequency.value = 330;

harmonyGain = audioContext.createGain();
harmonyGain.gain.value = 0;

harmonyOscillator.connect(harmonyGain);
harmonyPan = audioContext.createStereoPanner();

harmonyGain.connect(harmonyPan);
harmonyPan.connect(masterGain);
harmonyOscillator.start();


const noiseBuffer = audioContext.createBuffer(
    1,
    audioContext.sampleRate * 5,
    audioContext.sampleRate
);

const noiseData = noiseBuffer.getChannelData(0);

for (let i = 0; i < noiseData.length; i++) {
    noiseData[i] = Math.random() * 2 - 1;
}

noiseSource = audioContext.createBufferSource();
noiseSource.buffer = noiseBuffer;
noiseSource.loop = true;
noiseFilter = audioContext.createBiquadFilter();
noiseFilter.type = "lowpass";
noiseFilter.frequency.value = 180;
noiseFilter.Q.value = 0.5;

noiseGain = audioContext.createGain();
noiseGain.gain.value = 0;

noiseSource.connect(noiseFilter);
noiseFilter.connect(noiseGain);
noisePan = audioContext.createStereoPanner();

noiseGain.connect(noisePan);
noisePan.connect(masterGain);

noiseSource.start();

}
const soundToggle = document.getElementById("sound-toggle");
const entranceScreen =
    document.getElementById("entrance-screen");

const entranceMessage =
    document.getElementById("entrance-message");

entranceMessage.textContent = entranceMessages[
    Math.floor(Math.random() * entranceMessages.length)
];

entranceMessage.addEventListener("click", async () => {

    if (hasEntered)
        return;

    hasEntered = true;

    startTime = performance.now();
    lastTime = startTime;
    breathPhase = 0;

    entranceScreen.classList.add("entered");
    entranceMessage.disabled = true;

    if (soundEnabled) {

        try {

            if (audioContext === null) {
                initializeAudio();
            }

            await audioContext.resume();

            if (soundEnabled && !secretTriggered) {
                masterGain.gain.setTargetAtTime(
                    0.4,
                    audioContext.currentTime,
                    0.3
                );
            }

        } catch (error) {
            console.warn("Audio unavailable:", error);
        }

    }

});

soundToggle.addEventListener("click", async () => {

    if (secretTriggered)
        return;

    if (audioContext === null) {
        initializeAudio();
    }

    await audioContext.resume();

    soundEnabled = !soundEnabled;

    masterGain.gain.setTargetAtTime(
        soundEnabled ? 0.4 : 0,
        audioContext.currentTime,
        0.3
    );

    soundToggle.textContent =
        soundEnabled ? "SOUND: ON" : "SOUND: OFF";

    soundToggle.setAttribute("aria-pressed", soundEnabled);

});
function playTwitchSound() {

    if (!audioContext || !soundEnabled || secretTriggered)
        return;

    const now = audioContext.currentTime;

    const twitchOscillator = audioContext.createOscillator();
    const twitchGain = audioContext.createGain();

    twitchOscillator.type = "triangle";

    const startingPitch = 150 + Math.random() * 40;

    twitchOscillator.frequency.setValueAtTime(
        startingPitch, now
    );

    twitchOscillator.frequency.exponentialRampToValueAtTime(
        55, now + 0.09
    );

    twitchGain.gain.setValueAtTime(0, now);

    twitchGain.gain.linearRampToValueAtTime(
        0.030, now + 0.01
    );

    twitchGain.gain.exponentialRampToValueAtTime(
        0.001, now + 0.09
    );

    twitchOscillator.connect(twitchGain);
    twitchGain.connect(audioContext.destination);

    twitchOscillator.start(now);
    twitchOscillator.stop(now + 0.1);

    twitchOscillator.onended = () => {
        twitchOscillator.disconnect();
        twitchGain.disconnect();
    };

}

const journalHotspot =
    document.getElementById("journal-hotspot");

const journalCodeOverlay =
    document.getElementById("journal-code-overlay");

const journalCodeClose =
    document.getElementById("journal-code-close");

const journalDigits =
    document.querySelectorAll("#journal-digits input");

const journalSubmit =
    document.getElementById("journal-code-submit");

journalDigits.forEach((digit, index) => {

    digit.addEventListener("input", () => {

        digit.value = digit.value.replace(/[^0-9]/g, "");

        if (digit.value && index < journalDigits.length - 1) {
            journalDigits[index + 1].focus();
        }

    });

    digit.addEventListener("keydown", (event) => {

        if (event.key === "Backspace" &&
            !digit.value && index > 0) {

            journalDigits[index - 1].focus();

        }

        if (event.key === "Enter") {
            event.preventDefault();
            journalSubmit.click();
        }

    });

    digit.addEventListener("focus", () => {
        digit.select();
    });

});

async function rejectJournalCode() {

    playJournalErk();

    const order = Array.from(journalDigits)
    .map(digit => ({ digit, random: Math.random() }))
    .sort((a, b) => a.random - b.random);

const animations = order.map(({ digit }, index) => {

        return digit.animate(
            [
                {
                    opacity: 1,
                    filter: "blur(0px)"
                },
                {
                    opacity: 0,
                    filter: "blur(5px)"
                }
            ],
            {
                duration: 180,
                delay: index * 110,
                fill: "forwards"
            }
        );

    });

    await Promise.all(
        animations.map(animation => animation.finished)
    );

    journalDigits.forEach(digit => {
        digit.value = "";
    });

    animations.forEach(animation => {
        animation.cancel();
    });

    if (!journalCodeOverlay.hidden) {
        journalDigits[0].focus();
    }
}

    const journalErkSound =
    document.getElementById("journal-erk-sound");

function playJournalErk() {

    if (!soundEnabled)
        return;

    journalErkSound.currentTime = 0;
    journalErkSound.volume = 0.15;

    journalErkSound.playbackRate =
        0.85 + Math.random() * 0.30;

    journalErkSound.preservesPitch = false;

    journalErkSound.play().catch(() => {});
}
const journalCooldownText =
    document.getElementById("journal-cooldown");

let journalCooldownUntil =
    Number(sessionStorage.getItem("journalCooldownUntil")) || 0;

function showJournalCooldown(firstTime = false) {

    const duration = firstTime ? 5000 : 3200;
    const gameTitle = document.querySelector("main h1");

journalCooldownText.style.top =
    (gameTitle.getBoundingClientRect().top - 24) + "px";

    const seconds = Math.max(
        0,
        Math.ceil((journalCooldownUntil - Date.now()) / 1000)
    );

    journalCooldownText.textContent =
        "you have " + seconds + " seconds";

    journalCooldownText.getAnimations().forEach(animation => {
        animation.cancel();
    });

    journalCooldownText.animate(
        [
            { opacity: 0 },
            { opacity: 1, offset: 500 / duration },
            { opacity: 1, offset: 1 - 700 / duration },
            { opacity: 0 }
        ],
        {
            duration: duration,
            easing: "ease-in-out"
        }
    );

}

journalHotspot.addEventListener("click", () => {
    if (Date.now() < journalCooldownUntil) {
    showJournalCooldown();
    return;
}
    journalCodeOverlay.hidden = false;
    playJournalErk();
    journalDigits.forEach(digit => {
    digit.value = "";
});

journalDigits[0].focus();

    const panel =
        document.getElementById("journal-code-panel");

    const scale = 1.4 + Math.random() * 1.4;

    const rotation = (15 + Math.random() * 25) *
        (Math.random() < 0.5 ? -1 : 1);

    const offsetX = (Math.random() - 0.5) * 160;
    const offsetY = (Math.random() - 0.5) * 100;

    panel.animate(
        [
            {
                transform: `
                    translate(${offsetX}px, ${offsetY}px)
                    rotate(${rotation}deg)
                    scale(${scale})
                `
            },
            {
                transform: "none"
            }
        ],
        {
            duration: 80,
            easing: "steps(1, end)"
        }
    );
});

journalCodeClose.addEventListener("click", () => {
    journalCodeOverlay.hidden = true;
});

journalSubmit.addEventListener("click", async () => {

    const code = Array.from(journalDigits)
        .map(digit => digit.value)
        .join("");

    if (code.length !== 4 || journalSubmit.disabled)
        return;

    journalSubmit.disabled = true;

    try {

        const response = await fetch(
            "https://malimaginia-journal.joshua-gillard7715.workers.dev/verify",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                 code,
                 wantAssets: true
                })
            }
        );

       const assetResponse =
    response.headers.get("Content-Type")
    ?.includes("multipart/form-data");

const result = response.ok && assetResponse
    ? { success: true }
    : await response.json();

        if (journalCodeOverlay.hidden)
            return;

        if (response.status === 429) {

    journalCodeOverlay.hidden = true;

    journalCooldownUntil = Date.now() + 60000;

    sessionStorage.setItem(
        "journalCooldownUntil",
        String(journalCooldownUntil)
    );

    showJournalCooldown(true);

} else if (response.ok && result.success) {
    await loadJournalTextures(response);

if (journalCodeOverlay.hidden)
    return;

            journalCodeOverlay.hidden = true;

            openJournal();

        } else {

            await rejectJournalCode();

            if (!response.ok) {
                console.warn("Journal response:", response.status);
            }

        }

    } catch (error) {

        console.error("Journal connection failed:", error);

    } finally {

        journalSubmit.disabled = false;

    }

});

const journalOverlay =
    document.getElementById("journal-overlay");

const journalBook =
    document.getElementById("journal-book");
function setJournalAmbience(quiet) {

    if (!audioContext || !journalAmbienceGain)
        return;

    const now = audioContext.currentTime;

    journalAmbienceGain.gain.cancelScheduledValues(now);

    journalAmbienceGain.gain.setTargetAtTime(
        quiet ? 0.08 : 1,
        now,
        0.35
    );

}

let journalTextureUrls = [];

async function loadJournalTextures(response) {

    const assets = await response.formData();

    const names = [
        "journal-cover.png",
        "journal-blank.png",
        "journal-entry.png"
    ];

    const urls = [];

    try {

        for (const name of names) {

            const file = assets.get(name);

            if (!(file instanceof Blob))
                throw new Error("Missing journal texture");

            const url = URL.createObjectURL(file);

            urls.push(url);

            const image = new Image();
            image.src = url;

            await image.decode();
        }

    } catch (error) {

        urls.forEach(url => URL.revokeObjectURL(url));
        throw error;

    }

    journalTextureUrls.forEach(url => {
        URL.revokeObjectURL(url);
    });

    journalTextureUrls = urls;

    journalBook.style.setProperty(
        "--journal-front", "url(" + urls[0] + ")"
    );

    journalBook.style.setProperty(
        "--journal-blank", "url(" + urls[1] + ")"
    );

    journalBook.style.setProperty(
        "--journal-entry", "url(" + urls[2] + ")"
    );

}
let lastJournalAngle = 0;

function randomizeJournalAngle() {

    let angle;

    do {
        angle = Math.random() * 8 - 4;
    } while (
        Math.abs(angle - lastJournalAngle) < 1.5 ||
        Math.abs(angle) < 0.7
    );

    lastJournalAngle = angle;

    journalBook.style.setProperty(
        "--journal-rest-angle",
        angle + "deg"
    );

}

const journalOpenSound =
    document.getElementById("journal-open-sound");

const journalCloseSound =
    document.getElementById("journal-close-sound");

function playJournalCoverSound(opening) {

    if (!soundEnabled)
        return;

    const sound = opening
        ? journalOpenSound
        : journalCloseSound;

    journalOpenSound.pause();
    journalCloseSound.pause();

    sound.currentTime = 0;

    sound.volume = opening
    ? 0.25 + Math.random() * 0.05
    : 0.12 + Math.random() * 0.04;

    sound.playbackRate =
        1.0 + Math.random() * 0.15;

    sound.preservesPitch = false;

    sound.play().catch(() => {});

}

function openJournal() {
    randomizeJournalAngle();
    journalPauseStarted = performance.now();
    setJournalAmbience(true);

    journalOverlay.hidden = false;

    journalOverlay.animate(
        [
            { opacity: 0 },
            { opacity: 1 }
        ],
        {
            duration: 1000,
            easing: "ease-in-out"
        }
    );

    journalBook.focus({ preventScroll: true });
}

let journalClosing = false;

async function closeJournal() {

    if (journalClosing || journalOverlay.hidden)
        return;

    journalClosing = true;
    resetJournalTilt();

    if (journalBook.classList.contains("is-open")) {
        playJournalCoverSound(false);
        randomizeJournalAngle();
        journalBook.classList.remove("is-open");
        resetJournalZoom();

        await new Promise(resolve =>
            setTimeout(resolve, 1000)
        );
    }

    await new Promise(resolve =>
        setTimeout(resolve, 1000)
    );

    const fade = journalBook.animate(
        [
            { opacity: 1 },
            { opacity: 0 }
        ],
        {
            duration: 800,
            easing: "ease-in-out",
            fill: "forwards"
        }
    );

    await fade.finished;
    const exitMessage = journalCooldownText;

exitMessage.textContent = "writing helps.";

exitMessage.classList.add("journal-writing-message");

const gameTitle = document.querySelector("main h1");

exitMessage.style.top =
    (gameTitle.getBoundingClientRect().top - 24) + "px";

const messageFade = exitMessage.animate(
    [
        { opacity: 0 },
        { opacity: 1, offset: 0.10 },
        { opacity: 1, offset: 0.50 },
        { opacity: 0 }
    ],
    {
        duration: 8000,
        easing: "linear"
    }
);

// Wait until the message begins fading out.
await new Promise(resolve =>
    setTimeout(resolve, 4000)
);

// Resume reality.
if (journalPauseStarted !== null) {

    const now = performance.now();

    startTime += now - journalPauseStarted;
    lastTime = now;

    journalPauseStarted = null;

    setJournalAmbience(false);

}

// Let the message finish disappearing.
await messageFade.finished;
exitMessage.classList.remove("journal-writing-message");
exitMessage.textContent = "";

journalOverlay.hidden = true;

fade.cancel();

journalClosing = false;
}
journalBook.addEventListener("click", () => {

    if (journalClosing)
        return;

    if (journalBook.classList.contains("is-open")) {

        playJournalCoverSound(false);

        randomizeJournalAngle();

        journalTiltStage.classList.remove("is-touching");

        resetJournalZoom();

        journalBook.classList.remove("is-open");

    } else {

        playJournalCoverSound(true);

        resetJournalZoom();

        journalBook.classList.add("is-open");

    }

});

journalOverlay.addEventListener("click", event => {

    if (event.target === journalOverlay) {
        closeJournal();
    }

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape" && !journalOverlay.hidden) {
        closeJournal();
    }

});

const journalTiltStage =
    document.getElementById("journal-tilt-stage");
function resetJournalZoom() {
    journalTouchScale = 1;
    journalTouchX = 0;
    journalTouchY = 0;

    journalTiltStage.style.setProperty(
        "--journal-zoom", "1"
    );

    journalTiltStage.style.setProperty(
        "--journal-pan-x", "0px"
    );

    journalTiltStage.style.setProperty(
        "--journal-pan-y", "0px"
    );

}

function updateJournalZoom(event) {

    if (!journalBook.classList.contains("is-open")) {
        resetJournalZoom();
        return;
    }

    const bounds = journalOverlay.getBoundingClientRect();

    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;

    const dx = event.clientX - centerX;
    const dy = event.clientY - centerY;

    const halfWidth = journalBook.offsetWidth;
    const halfHeight = journalBook.offsetHeight / 2;

    const hovering =
        Math.abs(dx) <= halfWidth &&
        Math.abs(dy) <= halfHeight;

    if (!hovering) {
        resetJournalZoom();
        return;
    }

    const zoom = 1.85;

    journalTiltStage.style.setProperty(
        "--journal-zoom", zoom
    );

    journalTiltStage.style.setProperty(
        "--journal-pan-x",
        -dx * (zoom - 1) + "px"
    );

    journalTiltStage.style.setProperty(
        "--journal-pan-y",
        -dy * (zoom - 1) + "px"
    );

}
function resetJournalTilt() {
    resetJournalZoom();

    journalTiltStage.style.setProperty(
        "--journal-tilt-x", "0deg"
    );

    journalTiltStage.style.setProperty(
        "--journal-tilt-y", "0deg"
    );

}

journalOverlay.addEventListener("pointermove", event => {

    if (journalClosing || event.pointerType !== "mouse")
        return;

    const x =
        (event.clientX / window.innerWidth) * 2 - 1;

    const y =
        (event.clientY / window.innerHeight) * 2 - 1;

    updateJournalZoom(event);
    const strength =
        journalBook.classList.contains("is-open")
            ? 7
            : 14;

    journalTiltStage.style.setProperty(
        "--journal-tilt-x", y * strength + "deg"
    );

    journalTiltStage.style.setProperty(
        "--journal-tilt-y", -x * strength + "deg"
    );

});

journalOverlay.addEventListener("pointerleave", event => {

    if (event.pointerType === "mouse") {
        resetJournalTilt();
    }

});

let journalTouchScale = 1;
let journalTouchX = 0;
let journalTouchY = 0;

let journalTouchGesture = null;
let journalTouchMoved = false;
let journalIgnoreTapUntil = 0;

function touchDistance(touches) {

    return Math.hypot(
        touches[0].clientX - touches[1].clientX,
        touches[0].clientY - touches[1].clientY
    );

}

function applyJournalTouchView() {

    const maxX = Math.max(
        0,
        journalBook.offsetWidth * journalTouchScale -
        window.innerWidth / 2
    );

    const maxY = Math.max(
        0,
        (journalBook.offsetHeight * journalTouchScale -
        window.innerHeight) / 2
    );

    journalTouchX = Math.max(
        -maxX, Math.min(maxX, journalTouchX)
    );

    journalTouchY = Math.max(
        -maxY, Math.min(maxY, journalTouchY)
    );

    journalTiltStage.style.setProperty(
        "--journal-zoom", journalTouchScale
    );

    journalTiltStage.style.setProperty(
        "--journal-pan-x", journalTouchX + "px"
    );

    journalTiltStage.style.setProperty(
        "--journal-pan-y", journalTouchY + "px"
    );

}

journalOverlay.addEventListener("touchstart", event => {

    if (journalClosing ||
        !journalBook.classList.contains("is-open"))
        return;

    if (!journalTouchGesture &&
        !journalBook.contains(event.target))
        return;

    if (event.touches.length === 2) {

        event.preventDefault();

        journalTouchMoved = true;

        journalTouchGesture = {
            type: "pinch",
            distance: touchDistance(event.touches),
            scale: journalTouchScale
        };

        journalTiltStage.classList.add("is-touching");

    } else if (event.touches.length === 1) {

        journalTouchMoved = false;

        journalTouchGesture = {
            type: "drag",
            x: event.touches[0].clientX,
            y: event.touches[0].clientY,
            panX: journalTouchX,
            panY: journalTouchY
        };

    }

}, { passive: false });

journalOverlay.addEventListener("touchmove", event => {

    if (!journalTouchGesture || journalClosing)
        return;

    if (journalTouchGesture.type === "pinch" &&
        event.touches.length === 2) {

        event.preventDefault();

        const ratio =
            touchDistance(event.touches) /
            journalTouchGesture.distance;

        journalTouchScale = Math.max(
            1,
            Math.min(3, journalTouchGesture.scale * ratio)
        );

        applyJournalTouchView();

    } else if (journalTouchGesture.type === "drag" &&
        event.touches.length === 1 &&
        journalTouchScale > 1) {

        const dx =
            event.touches[0].clientX - journalTouchGesture.x;

        const dy =
            event.touches[0].clientY - journalTouchGesture.y;

        if (Math.abs(dx) + Math.abs(dy) > 5) {
            journalTouchMoved = true;
        }

        if (journalTouchMoved) {

            event.preventDefault();

            journalTiltStage.classList.add("is-touching");

            journalTouchX = journalTouchGesture.panX + dx;
            journalTouchY = journalTouchGesture.panY + dy;

            applyJournalTouchView();

        }

    }

}, { passive: false });

journalOverlay.addEventListener("touchend", event => {

    if (journalTouchMoved) {

        event.preventDefault();

        journalIgnoreTapUntil = performance.now() + 300;

    }

    if (event.touches.length === 0) {

        journalTouchGesture = null;
        journalTouchMoved = false;

        journalTiltStage.classList.remove("is-touching");

    }

}, { passive: false });

journalOverlay.addEventListener("touchcancel", () => {

    journalTouchGesture = null;
    journalTouchMoved = false;

    journalTiltStage.classList.remove("is-touching");

});

journalOverlay.addEventListener("click", event => {

    if (performance.now() < journalIgnoreTapUntil) {

        event.preventDefault();
        event.stopPropagation();

    }

}, true);
