// === WALLET + NFT TRACKER ===

let provider, signer, userAddress;
const fakeBalance = Math.floor(Math.random() * 1000 + 100);

async function connectWallet() {
  if (!window.ethereum) {
    alert("MetaMask not found. Install it first!");
    return;
  }
  try {
    provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    signer = await provider.getSigner();
    userAddress = await signer.getAddress();

    document.getElementById("wallet-address").textContent =
      `Connected: ${userAddress.slice(0, 6)}...${userAddress.slice(-4)}`;

    document.getElementById("real-balance").textContent =
      `Balance: ${fakeBalance} $REAL`;

    localStorage.setItem("wallet", userAddress);
    loadNFTs(userAddress);
  } catch (e) {
    console.error(e);
  }
}

document.getElementById("connect-wallet").addEventListener("click", connectWallet);

// === NFT INVENTORY (mock) ===
function loadNFTs(address) {
  const mockNFTs = [
    { id: 1, name: "Rune of Power", image: "img/Mask group.png" },
    { id: 2, name: "Portal Key", image: "img/swordman.webp" },
    { id: 3, name: "Avatar Badge", image: "img/stones.png" },
  ];

  const grid = document.getElementById("nft-grid");
  grid.innerHTML = "";

  mockNFTs.forEach(nft => {
    const card = document.createElement("div");
    card.className = "nft-card";
    card.innerHTML = `
      <img src="${nft.image}" alt="${nft.name}" width="100">
      <h4>${nft.name}</h4>
      <p>ID #${nft.id}</p>
      <p>Owner: ${address.slice(0,6)}...${address.slice(-4)}</p>
    `;
    grid.appendChild(card);
  });
}

// Auto-connect if wallet cached
window.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("wallet");
  if (saved) {
    document.getElementById("wallet-address").textContent =
      `Connected: ${saved.slice(0,6)}...${saved.slice(-4)}`;
    document.getElementById("real-balance").textContent =
      `Balance: ${fakeBalance} $REAL`;
    loadNFTs(saved);
  }
});
