const API_URL = "http://localhost:5000";

async function checkBackend() {

try {

const response = await fetch(`${API_URL}/health`);

const data = await response.json();

console.log("Backend status:", data);

} catch (error) {

console.error("Backend not reachable");

}

}

checkBackend();

document.querySelector(".sos-btn").addEventListener("click", () => {

alert("SOS Triggered (Week 1 placeholder)");

});