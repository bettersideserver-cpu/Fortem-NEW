// Apply the settings from HotspotPositions.js when each tour marker is created.
window.applyHotspotPosition = (room, target, index, marker, defaults) => {
    const tower = document.body.dataset.retailTower;
    const key = [tower, room, index].join(':');
    const settings = { ...defaults, ...window.hotspotPositions?.[key] };
    const horizontal = settings.x * Math.PI / 180;
    const vertical = Math.max(-85, Math.min(85, settings.y)) * Math.PI / 180;
    marker.position.set(
        5000 * Math.cos(vertical) * Math.cos(horizontal),
        5000 * Math.sin(vertical),
        5000 * Math.cos(vertical) * Math.sin(horizontal)
    );
    marker.scale.set(settings.size, settings.size, 1);
};
