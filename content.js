(() => {
    'use strict';

    let mouseInterval = null;
    window.isMouseEnabled = true;

    const blockList = ['visibilitychange','webkitvisibilitychange','mozvisibilitychange','blur','focus','focusin','focusout','pagehide'];

    Object.defineProperties(document, {
        hidden: { get: () => false, configurable: true },
        visibilityState: { get: () => 'visible', configurable: true },
        hasFocus: { value: () => true, configurable: true }
    });

    blockList.forEach(ev => {
        window.addEventListener(ev, e => e.stopImmediatePropagation(), { capture: true });
    });

    const origAdd = EventTarget.prototype.addEventListener;
    EventTarget.prototype.addEventListener = function(type, listener, options) {
        if (blockList.includes(type)) return;
        return origAdd.call(this, type, listener, options);
    };

    function simulateMouse() {
        if (!window.isMouseEnabled) return;
        const x = Math.random() * window.innerWidth * 0.7 + 100;
        const y = Math.random() * window.innerHeight * 0.7 + 100;
        document.dispatchEvent(new MouseEvent('mousemove', {clientX: x, clientY: y, bubbles: true}));
    }

    window.startMouse = () => {
        if (mouseInterval) clearInterval(mouseInterval);
        mouseInterval = setInterval(simulateMouse, 2800);
    };

    window.stopMouse = () => {
        if (mouseInterval) clearInterval(mouseInterval);
        mouseInterval = null;
    };

    window.toggleMouseSimulation = () => {
        window.isMouseEnabled = !window.isMouseEnabled;
        if (window.isMouseEnabled) window.startMouse();
        else window.stopMouse();
        return window.isMouseEnabled;
    };

    window.getStatus = () => ({ mouseSimulation: window.isMouseEnabled });

    // Bật mặc định
    window.startMouse();

    console.log('%c✅ Always On Focus Pro - Mouse: BẬT', 'color:lime;font-size:16px');
})();