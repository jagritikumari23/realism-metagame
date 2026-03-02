window.addEventListener('DOMContentLoaded', () => {
  const avatar = JSON.parse(localStorage.getItem('avatar'));
  if (avatar) {
    document.querySelector('.hero-info p').innerHTML =
      `Welcome back, <b>${avatar.name}</b> the <b>${avatar.cls}</b>. Enter the Metagame Layer.`;
  }
});




// 🎮 Video Switcher
const nextButton = document.querySelector('.next-btn');
const video = document.querySelector('.hero-video');

const movieList = [
  './videos/hero-1.mp4',
  './videos/hero-2.mp4',
  './videos/hero-3.mp4',
  './videos/hero-4.mp4'
];
let index = 0;

if (nextButton) {
  nextButton.addEventListener('click', () => {
    index = (index + 1) % movieList.length;
    video.src = movieList[index];
    video.load();
    video.play();

    // Button feedback
    nextButton.style.transform = 'translate(-50%, 50%) scale(0.9)';
    setTimeout(() => {
      nextButton.style.transform = 'translate(-50%, 50%) scale(1)';
    }, 200);
    console.log("Switched to:", movieList[index]);
  });
}

// 🪐 Cinematic Entry Screen Animation using GSAP
window.addEventListener("load", () => {
  const entryScreen = document.getElementById("entry-screen");
  const enterBtn = document.getElementById("enter-btn");
  const soundToggle = document.getElementById("sound-toggle");

  // 🎵 Background Sound
  const bgMusic = new Audio("sounds/harmonic-hum-100812.mp3");
  bgMusic.loop = true;
  bgMusic.volume = 0.3;
  let soundOn = false;

  soundToggle.addEventListener("click", () => {
    if (soundOn) {
      bgMusic.pause();
      soundToggle.textContent = "🔇";
    } else {
      bgMusic.play().catch(err => console.log("Audio play failed:", err));
      soundToggle.textContent = "🔊";
    }
    soundOn = !soundOn;
  });

  // 🎬 GSAP Entry Animation
  gsap.timeline()
    .to(".loading-text", { opacity: 1, duration: 2, ease: "power2.out" })
    .to(".logo-glitch", { opacity: 1, duration: 2, delay: 0.5, ease: "power3.out" })
    .to(".enter-btn", { opacity: 1, duration: 1, ease: "power2.out" }, "-=1");

  // 🚪 Cinematic Fade + Zoom Transition when "Enter Portal" is clicked
  enterBtn.addEventListener("click", () => {
    const portal = document.getElementById("portal-transition");

    // Optional portal sound (with error handling)
    const portalSound = new Audio("sounds/portal-whoosh.mp3");
    portalSound.volume = 0.6;
    portalSound.play().catch(err => console.log("Portal sound not available:", err));

    // 1️⃣ Fade and zoom the entry screen
    gsap.to("#entry-screen", {
      scale: 1.2,
      filter: "blur(10px)",
      opacity: 0,
      duration: 1.5,
      ease: "power2.inOut",
    });

    // 2️⃣ Flash / portal zoom transition
    gsap.to(portal, {
      opacity: 1,
      scale: 1.5,
      duration: 0.8,
      delay: 0.5,
      ease: "power3.out",
      onComplete: () => {
        // 3️⃣ Reveal hero section
        gsap.to(portal, {
          opacity: 0,
          duration: 1.2,
          delay: 0.2,
          ease: "power2.inOut",
          onComplete: () => {
            portal.style.display = "none";
            entryScreen.style.display = "none";
            const heroVideo = document.querySelector(".hero-video");
            gsap.fromTo(heroVideo, { filter: "brightness(0.3)" }, { filter: "brightness(1)", duration: 2 });
          },
        });
      },
    });
  });

  // ✨ Initialize Floating Particles (after everything loads)
  if (typeof particlesJS !== 'undefined') {
    particlesJS("particles-js", {
      particles: {
        number: { value: 80 },
        size: { value: 2 },
        color: { value: "#00ffe1" },
        move: { speed: 1, direction: "none", out_mode: "out" },
        line_linked: { enable: false },
        opacity: { value: 0.6 },
      },
      interactivity: {
        events: { onhover: { enable: true, mode: "repulse" } },
        modes: { repulse: { distance: 80 } },
      },
    });
  }
});

// 🌌 HERO SECTION INTERACTIONS
const watchBtn = document.querySelector(".watch-btn");
const nexusBtn = document.querySelector(".nexus-btn");
const trailerModal = document.getElementById("trailer-modal");
const closeModal = document.getElementById("close-modal");
const trailerVideo = document.getElementById("trailer-video");

// 🎬 Open YouTube Trailer Modal
if (watchBtn) {
  watchBtn.addEventListener("click", () => {
    trailerModal.classList.add("active");
    trailerVideo.src = "https://www.youtube.com/embed/ScMzIvxBSi4?autoplay=1";
  });
}

// ❌ Close Modal
if (closeModal) {
  closeModal.addEventListener("click", () => {
    trailerModal.classList.remove("active");
    trailerVideo.src = ""; // Stop video playback
  });
}

// 🚪 Smooth Scroll to Next Section
if (nexusBtn) {
  nexusBtn.addEventListener("click", () => {
    const aboutSection = document.querySelector("#about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  });
}

// 🌈 Zoom-Out Video on Scroll
window.addEventListener("scroll", () => {
  const heroVideo = document.querySelector(".hero-video");
  if (heroVideo) {
    const scrollY = window.scrollY;
    if (scrollY < 400) {
      heroVideo.style.transform = `scale(${1 + scrollY / 2000})`;
    }
  }
});

// 🌌 Enhanced About Section JavaScript

// Generate Ambient Particles
function createAmbientParticles() {
  const container = document.getElementById('ambient-particles');
  if (!container) return;
  
  const particleCount = 30;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random position
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    
    // Random movement
    particle.style.setProperty('--tx', (Math.random() - 0.5) * 200 + 'px');
    particle.style.setProperty('--ty', (Math.random() - 0.5) * 200 + 'px');
    
    // Random animation delay
    particle.style.animationDelay = Math.random() * 5 + 's';
    particle.style.animationDuration = (10 + Math.random() * 10) + 's';
    
    container.appendChild(particle);
  }
}

// Enhanced autoTakeFull Animation with Intersection Observer
function setupFullScreenExpansion() {
  const imageContainer = document.getElementById('about-image-container');
  if (!imageContainer) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio > 0.8) {
        setTimeout(() => {
          imageContainer.classList.add('expanding');
        }, 500);
      }
    });
  }, {
    threshold: [0.8]
  });

  observer.observe(imageContainer);
}

// 3D Parallax Effect on Mouse Move
function setup3DParallax() {
  const hologramImage = document.getElementById('hologram-image');
  const container = document.getElementById('about-image-container');
  
  if (!hologramImage || !container) return;

  container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (x - centerX) / 20;
    
    hologramImage.style.transform = `
      translateY(-20px) 
      rotateX(${-rotateX}deg) 
      rotateY(${rotateY}deg)
    `;
  });

  container.addEventListener('mouseleave', () => {
    hologramImage.style.transform = 'translateY(-20px) rotateY(0deg) rotateX(0deg)';
  });
}

// Initialize Enhanced About Section
function initEnhancedAboutSection() {
  createAmbientParticles();
  setupFullScreenExpansion();
  setup3DParallax();
  console.log('✨ Enhanced About Section initialized');
}

// Run on DOM load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initEnhancedAboutSection);
} else {
  initEnhancedAboutSection();
}



window.addEventListener('DOMContentLoaded', () => {
  const trailerBtn = document.querySelector('.watch-btn');
  if (trailerBtn) {
    trailerBtn.disabled = true;
    trailerBtn.style.opacity = '0.5';
  }
});



function resetRunes() {
  localStorage.removeItem('collectedRunes');
  location.reload();
}


// === WEB3 WALLET CONNECTION ===
let provider;
let signer;
let userAddress = null;

// Fake token balance for demo
let fakeBalance = Math.floor(Math.random() * 1000 + 50);

async function connectWallet() {
  if (typeof window.ethereum !== "undefined") {
    try {
      provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      signer = await provider.getSigner();
      userAddress = await signer.getAddress();

      document.getElementById("wallet-address").textContent =
        "Connected: " + userAddress.slice(0, 6) + "..." + userAddress.slice(-4);

      document.getElementById("real-balance").textContent =
        `Balance: ${fakeBalance} $REAL`;

      // Store locally
      localStorage.setItem("wallet", userAddress);
      console.log("Wallet connected:", userAddress);
    } catch (error) {
      console.error(error);
      alert("Wallet connection failed. Please try again.");
    }
  } else {
    alert("MetaMask not found! Please install MetaMask extension.");
  }
}

document
  .getElementById("connect-wallet")
  .addEventListener("click", connectWallet);



// Trigger lobby after intro
document.getElementById('enter-btn').addEventListener('click', () => {
  document.getElementById('entry-screen').classList.add('fade-out');
  setTimeout(() => {
    document.getElementById('nexus-lobby').classList.remove('hidden');
    initLobby();
  }, 1500);
});

// When user clicks Enter Metagame, hide lobby & show main site
document.getElementById('enter-metaverse').addEventListener('click', () => {
  const lobby = document.getElementById('nexus-lobby');
  lobby.style.opacity = '0';
  
  setTimeout(() => {
    lobby.classList.add('hidden');
    avatarModal.style.display = 'flex'; // open avatar creator
  }, 1000);
});




// === AVATAR MODAL FUNCTIONALITY ===

// Select DOM elements
const avatarModal = document.getElementById('avatar-modal');
const closeAvatar = document.getElementById('close-avatar');
const saveAvatar = document.getElementById('save-avatar');

// OPTIONAL: Open modal from a button (for example, after entering Metagame)
document.getElementById('enter-metaverse').addEventListener('click', () => {
  // Hide the 3D lobby first
  document.getElementById('nexus-lobby').classList.add('hidden');
  
  // Show the avatar creation modal
  avatarModal.style.display = 'flex';
});

// Close modal when clicking the “×” button
closeAvatar.addEventListener('click', () => {
  avatarModal.style.display = 'none';
});

// Save avatar info
saveAvatar.addEventListener('click', () => {
  const name = document.getElementById('avatar-name').value.trim();
  const cls = document.getElementById('avatar-class').value;

  if (!name) {
    alert('Please enter your avatar name.');
    return;
  }

  const avatarData = { name, cls, createdAt: new Date().toISOString() };
  localStorage.setItem('avatar', JSON.stringify(avatarData));

  alert(`🎮 Welcome, ${name} the ${cls}! Your avatar is ready.`);
  avatarModal.style.display = 'none';

  // Show the main hero section
  document.querySelector('.hero-section').scrollIntoView({ behavior: 'smooth' });
});


async function generateLore(avatar) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "Generate a short fantasy quest description for the Realism metaverse." },
        { role: "user", content: `Avatar class: ${avatar.cls}, collected runes: ${avatar.runes}` }
      ]
    })
  });
  const data = await res.json();
  const lore = data.choices[0].message.content;
  document.getElementById("dynamic-lore").innerHTML = `<p>${lore}</p>`;
}





// === MINI QUEST SYSTEM: Collect the Runes ===

// Total number of runes
const totalRunes = 3;

// Load collected rune data from localStorage
let collectedRunes = JSON.parse(localStorage.getItem('collectedRunes')) || [];

// Select all rune elements
const runes = document.querySelectorAll('.rune');

// Initialize rune state on page load
runes.forEach(rune => {
  if (collectedRunes.includes(rune.id)) {
    rune.style.display = 'none'; // Hide already collected runes
  }

  rune.addEventListener('click', () => {
    if (!collectedRunes.includes(rune.id)) {
      collectedRunes.push(rune.id);
      localStorage.setItem('collectedRunes', JSON.stringify(collectedRunes));
      rune.style.opacity = '0';
      setTimeout(() => rune.style.display = 'none', 300);

      // Optional: Sound or visual feedback
      alert(`✨ You collected ${rune.id}! (${collectedRunes.length}/${totalRunes})`);

      if (collectedRunes.length === totalRunes) {
        unlockTrailer();
      }
    }
  });
});

// Function to unlock the trailer
function unlockTrailer() {
  alert("🎉 All Runes Collected! You have unlocked the Metagame Trailer!");

  // Enable the trailer button
  const trailerBtn = document.querySelector('.watch-btn');
  if (trailerBtn) {
    trailerBtn.disabled = false;
    trailerBtn.style.opacity = '1';
    trailerBtn.style.boxShadow = '0 0 20px #edff66';
  }
}




// === MOCK NFT INVENTORY ===
const mockNFTs = [
  { id: 1, name: "Rune of Power", image: "img/rune1.png" },
  { id: 2, name: "Avatar Badge", image: "img/avatar-badge.png" },
  { id: 3, name: "Portal Key", image: "img/rune2.png" },
];

function loadNFTs() {
  const grid = document.getElementById("nft-grid");
  mockNFTs.forEach((nft) => {
    const card = document.createElement("div");
    card.className = "nft-card";
    card.innerHTML = `
      <img src="${nft.image}" alt="${nft.name}" width="100"><br>
      <h4>${nft.name}</h4>
      <p>ID: ${nft.id}</p>
    `;
    grid.appendChild(card);
  });
}

loadNFTs();


// === LEADERBOARD MOCK ===
const leaderboard = [
  { name: "Jagriti", score: 350 },
  { name: "Nova", score: 290 },
  { name: "Aether", score: 260 },
];

function renderLeaderboard() {
  const list = document.getElementById("leaderboard-list");
  list.innerHTML = "";
  leaderboard.forEach((player, index) => {
    const li = document.createElement("li");
    li.textContent = `#${index + 1} ${player.name} — ${player.score} pts`;
    list.appendChild(li);
  });
}

renderLeaderboard();



// === NOVA NPC Chat System ===

// Replace this with your API endpoint or proxy
const API_URL = "https://api.openai.com/v1/chat/completions";
const API_KEY = "YOUR_API_KEY_HERE"; // Store securely in server, not frontend

const chatLog = document.getElementById("chat-log");
const input = document.getElementById("player-input");
const sendBtn = document.getElementById("send-msg");

sendBtn.addEventListener("click", async () => {
  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage("You", userMessage);
  input.value = "";

  const aiMessage = await getAIResponse(userMessage);
  appendMessage("NOVA", aiMessage);
});

function appendMessage(sender, text) {
  const msg = document.createElement("p");
  msg.innerHTML = `<b>${sender}:</b> ${text}`;
  chatLog.appendChild(msg);
  chatLog.scrollTop = chatLog.scrollHeight;
}

async function getAIResponse(prompt) {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: "You are NOVA, a wise futuristic AI guide inside the Realism metaverse." },
          { role: "user", content: prompt }
        ],
        temperature: 0.8
      })
    });

    const data = await res.json();
    return data.choices[0].message.content.trim();
  } catch (e) {
    console.error(e);
    return "I'm having trouble connecting to the Nexus right now.";
  }
}




const sentiment = new Sentiment();

function updateEnvironment(text) {
  const score = sentiment.analyze(text).score;
  const body = document.body;

  if (score > 2) {
    body.style.background = "radial-gradient(circle, #00ffe1, #001f1f)";
    document.getElementById("sound-toggle").textContent = "🎵";
  } else if (score < -2) {
    body.style.background = "radial-gradient(circle, #ff0033, #0a0000)";
    document.getElementById("sound-toggle").textContent = "💀";
  } else {
    body.style.background = "radial-gradient(circle, #222, #000)";
    document.getElementById("sound-toggle").textContent = "🔇";
  }
}

// Trigger it whenever user sends a message
sendBtn.addEventListener("click", () => updateEnvironment(input.value));
