let currentTabId = null;

function updateStatus() {
    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
        currentTabId = tabs[0].id;

        chrome.scripting.executeScript({
            target: { tabId: currentTabId },
            func: () => window.getStatus ? window.getStatus() : {mouseSimulation: false}
        }, (results) => {
            const status = results[0]?.result || {mouseSimulation: false};
            const statusEl = document.getElementById('status');
            const toggleBtn = document.getElementById('toggleBtn');

            if (status.mouseSimulation) {
                statusEl.innerHTML = '🟢 Mouse Simulation: <b>ĐANG BẬT</b>';
                statusEl.style.background = '#d4edda';
                statusEl.style.color = '#155724';
                toggleBtn.textContent = '⏸ TẮT Mouse Simulation';
                toggleBtn.style.background = '#dc3545';
            } else {
                statusEl.innerHTML = '🔴 Mouse Simulation: <b>ĐÃ TẮT</b>';
                statusEl.style.background = '#f8d7da';
                statusEl.style.color = '#721c24';
                toggleBtn.textContent = '▶ BẬT Mouse Simulation';
                toggleBtn.style.background = '#28a745';
            }
        });
    });
}

// Toggle button
document.getElementById('toggleBtn').addEventListener('click', () => {
    if (!currentTabId) return;

    chrome.scripting.executeScript({
        target: { tabId: currentTabId },
        func: () => window.toggleMouseSimulation()
    }, () => {
        setTimeout(updateStatus, 400);
    });
});

// Open buttons
document.getElementById('openYT').addEventListener('click', () => {
    chrome.scripting.executeScript({
        target: { tabId: currentTabId },
        func: () => window.openSafePopup && window.openSafePopup("https://youtube.com")
    });
});

document.getElementById('openGG').addEventListener('click', () => {
    chrome.scripting.executeScript({
        target: { tabId: currentTabId },
        func: () => window.openSafePopup && window.openSafePopup("https://google.com")
    });
});

// Init
updateStatus();