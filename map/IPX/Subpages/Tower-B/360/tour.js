/* fortmenTownsquare — Tower B retail tour. */
(() => {
    'use strict';
    const scenes = {

        "BG_10_Balcony_2": {
            "name": "Cafe — Balcony — Second angle",
            "image": "BG_10_Balcony_2"
        },

        "BG_12_Balcony_2": {
            "name": "Pizza Shop — Balcony — Second angle",
            "image": "BG_12_Balcony_2"
        },

        "BG_14_Balcony_2": {
            "name": "South Indian Resturant — Balcony — Second angle",
            "image": "BG_14_Balcony_2"
        },

        "BG_15_Balcony_2": {
            "name": "Tea hut — Balcony — Second angle",
            "image": "BG_15_Balcony_2"
        },

        "BG_16_Balcony_2": {
            "name": "Pan Asian — Balcony — Second angle",
            "image": "BG_16_Balcony_2"
        },

        "BG_17_Balcony_2": {
            "name": "North Indian Restaurant — Balcony — Second angle",
            "image": "BG_17_Balcony_2"
        },

        "BG_8_Balcony_2": {
            "name": "Apple Store — Balcony — Second angle",
            "image": "BG_8_Balcony_2"
        },

        "BG_9_Balcony_2": {
            "name": "Women Skincare — Balcony — Second angle",
            "image": "BG_9_Balcony_2"
        },
        "Sitting_Area_View": {
            "name": "Sitting Area",
            "image": "Sitting_Area_View"
        },
        "apple": {
                "name": "Apple Store",
                "image": "apple"
        },
        "skincare": {
                "name": "Women Skincare",
                "image": "skincare"
        },
        "cafe": {
                "name": "Cafe",
                "image": "cafe"
        },
        "pizza": {
                "name": "Pizza Shop",
                "image": "pizza"
        },
        "udd": {
                "name": "Oud",
                "image": "udd"
        },
        "sunglass": {
                "name": "Sunglass",
                "image": "sunglass"
        },
        "south": {
                "name": "South Indian Resturant",
                "image": "south"
        },
        "tea": {
                "name": "Tea hut",
                "image": "tea"
        },
        "pan": {
                "name": "Pan Asian",
                "image": "pan"
        },
        "north": {
                "name": "North Indian Restaurant",
                "image": "north"
        },
        "BG_8_Balcony": {
                "name": "Apple Store — Balcony",
                "image": "BG_8_Balcony"
        },
        "BG_9_Balcony": {
                "name": "Women Skincare — Balcony",
                "image": "BG_9_Balcony"
        },
        "BG_10_Balcony": {
                "name": "Cafe — Balcony",
                "image": "BG_10_Balcony"
        },
        "BG_11_Balcony": {
                "name": "Oud — Balcony",
                "image": "BG_11_Balcony"
        },
        "BG_12_Balcony": {
                "name": "Pizza Shop — Balcony",
                "image": "BG_12_Balcony"
        },
        "BG_13_Balcony": {
                "name": "Sunglass — Balcony",
                "image": "BG_13_Balcony"
        },
        "BG_14_Balcony": {
                "name": "South Indian Resturant — Balcony",
                "image": "BG_14_Balcony"
        },
        "BG_15_Balcony": {
                "name": "Tea hut — Balcony",
                "image": "BG_15_Balcony"
        },
        "BG_16_Balcony": {
                "name": "Pan Asian — Balcony",
                "image": "BG_16_Balcony"
        },
        "BG_17_Balcony": {
                "name": "North Indian Restaurant — Balcony",
                "image": "BG_17_Balcony"
        }
};
    // MANUAL HOTSPOTS: edit x/y angles in degrees and size for each marker.
    // These are placeholder positions. 'target' is the scene opened on click.
    // Add more objects to a scene's array for additional hotspots, or use [] for none.
    // Edit target (scene ID), or href (page URL), and x/y/size for each button.
    // +X = right, -X = left; +Y = up, -Y = down, relative to the starting view.
    // x=0, y=0 is centre. Larger size makes a larger icon (default 300).
    // #360- links are placeholders until you replace them.
    const balconyHotspots = {

        "BG_10_Balcony_2": [
            {
                "label": "360° — Cafe",
                "target": "cafe",
                "x": 5,
                "y": 0,
                "size": 300
            }
        ],

        "BG_12_Balcony_2": [
            {
                "label": "360° — Pizza Shop",
                "target": "pizza",
                "x": 5,
                "y": 0,
                "size": 300
            }
        ],

        "BG_14_Balcony_2": [
            {
                "label": "360° — South Indian Resturant",
                "target": "south",
                "x": 0,
                "y": 0,
                "size": 300
            }
        ],

        "BG_15_Balcony_2": [
            {
                "label": "360° — Tea hut",
                "target": "tea",
                "x": -4,
                "y": 0,
                "size": 300
            }
        ],

        "BG_16_Balcony_2": [
            {
                "label": "360° — Pan Asian",
                "target": "pan",
                "x": 0,
                "y": 0,
                "size": 300
            }
        ],

        "BG_17_Balcony_2": [
            {
                "label": "360° — North Indian Restaurant",
                "target": "north",
                "x": -6,
                "y": 0,
                "size": 300
            }
        ],

        "BG_8_Balcony_2": [
            {
                "label": "360° — Apple Store",
                "target": "apple",
                "x": 0,
                "y": 0,
                "size": 300
            }
        ],

        "BG_9_Balcony_2": [
            {
                "label": "360° — Women Skincare",
                "target": "skincare",
                "x": 0,
                "y": 0,
                "size": 300
            }
        ],
        "apple": [
                {
                        "label": "360° — Apple Store — Balcony",
                        "target": "BG_8_Balcony",
                        "x": 10.0,
                        "y": 0.0,
                        "size": 300.0
                }
        ],
        "skincare": [
                {
                        "label": "360° — Women Skincare — Balcony",
                        "target": "BG_9_Balcony",
                        "x": 0.0,
                        "y": 0.0,
                        "size": 300.0
                }
        ],
        "cafe": [
                {
                        "label": "360° — Cafe — Balcony",
                        "target": "BG_10_Balcony",
                        "x": 176.0,
                        "y": 0.0,
                        "size": 300.0
                }
        ],
        "pizza": [
                {
                        "label": "360° — Pizza Shop — Balcony",
                        "target": "BG_12_Balcony",
                        "x": 0.0,
                        "y": 0.0,
                        "size": 300.0
                }
        ],
        "udd": [
                {
                        "label": "360° — Oud — Balcony",
                        "target": "BG_11_Balcony",
                        "x": 180.0,
                        "y": 0.0,
                        "size": 300.0
                }
        ],
        "sunglass": [
                {
                        "label": "360° — Sunglass — Balcony",
                        "target": "BG_13_Balcony",
                        "x": 0.0,
                        "y": 0.0,
                        "size": 300.0
                }
        ],
        "south": [
                {
                        "label": "360° — South Indian Resturant — Balcony",
                        "target": "BG_14_Balcony",
                        "x": 0.0,
                        "y": 0.0,
                        "size": 300.0
                }
        ],
        "tea": [
                {
                        "label": "360° — Tea hut — Balcony",
                        "target": "BG_15_Balcony",
                        "x": -10.0,
                        "y": 0.0,
                        "size": 300.0
                }
        ],
        "pan": [
                {
                        "label": "360° — Pan Asian — Balcony",
                        "target": "BG_16_Balcony",
                        "x": 0.0,
                        "y": 0.0,
                        "size": 300.0
                }
        ],
        "north": [
                {
                        "label": "360° — North Indian Restaurant — Balcony",
                        "target": "BG_17_Balcony",
                        "x": 0.0,
                        "y": 0.0,
                        "size": 300.0
                }
        ],
        "BG_8_Balcony": [
            {
                "label": "360° — Next balcony angle",
                "target": "BG_8_Balcony_2",
                "x": 0,
                "y": 0,
                "size": 300
            }
        ],
        "BG_9_Balcony": [
            {
                "label": "360° — Next balcony angle",
                "target": "BG_9_Balcony_2",
                "x": 0,
                "y": 0,
                "size": 300
            }
        ],
        "BG_10_Balcony": [
            {
                "label": "360° — Next balcony angle",
                "target": "BG_10_Balcony_2",
                "x": 5,
                "y": 0,
                "size": 300
            }
        ],
        "BG_11_Balcony": [
                {
                        "label": "360° — Oud",
                        "target": "udd",
                        "x": 3.3,
                        "y": 0.0,
                        "size": 300.0
                }
        ],
        "BG_12_Balcony": [
            {
                "label": "360° — Next balcony angle",
                "target": "BG_12_Balcony_2",
                "x": 5,
                "y": 0,
                "size": 300
            }
        ],
        "BG_13_Balcony": [
                {
                        "label": "360° — Sunglass",
                        "target": "sunglass",
                        "x": 0.0,
                        "y": 0.0,
                        "size": 600.0
                }
        ],
        "BG_14_Balcony": [
            {
                "label": "360° — Next balcony angle",
                "target": "BG_14_Balcony_2",
                "x": 0,
                "y": 0,
                "size": 300
            }
        ],
        "BG_15_Balcony": [
            {
                "label": "360° — Next balcony angle",
                "target": "BG_15_Balcony_2",
                "x": -4,
                "y": 0,
                "size": 300
            }
        ],
        "BG_16_Balcony": [
            {
                "label": "360° — Next balcony angle",
                "target": "BG_16_Balcony_2",
                "x": 0,
                "y": 0,
                "size": 300
            }
        ],
        "BG_17_Balcony": [
            {
                "label": "360° — Next balcony angle",
                "target": "BG_17_Balcony_2",
                "x": -6,
                "y": 0,
                "size": 300
            }
        ]
};
    // STARTING CAMERA for each interior and balcony (angles in degrees).
    // x: +right / -left. y: +up / -down. 0,0 faces the original direction.
    // fov: smaller = zoom in, larger = zoom out (30..120; default 100).
    // These settings apply whenever the scene opens; hotspot positions stay independent.
    const cameraViews = {

        "BG_10_Balcony_2": {
            "x": 0,
            "y": 0,
            "fov": 76
        },

        "BG_12_Balcony_2": {
            "x": 0,
            "y": 0,
            "fov": 76
        },

        "BG_14_Balcony_2": {
            "x": 0,
            "y": 0,
            "fov": 76
        },

        "BG_15_Balcony_2": {
            "x": 0,
            "y": 0,
            "fov": 76
        },

        "BG_16_Balcony_2": {
            "x": 0,
            "y": 0,
            "fov": 76
        },

        "BG_17_Balcony_2": {
            "x": 0,
            "y": 0,
            "fov": 76
        },

        "BG_8_Balcony_2": {
            "x": 0,
            "y": 0,
            "fov": 76
        },

        "BG_9_Balcony_2": {
            "x": 0,
            "y": 0,
            "fov": 76
        },
        apple: { x: 0, y: 0, fov: 100 },
        skincare: { x: 0, y: 0, fov: 100 },
        cafe: { x: 165, y: 0, fov: 100 },
        pizza: { x: 0, y: 0, fov: 100 },
        udd: { x: 175, y: 0, fov: 100 },
        sunglass: { x: 0, y: 0, fov: 100 },
        south: { x: 0, y: 0, fov: 100 },
        tea: { x: 0, y: 0, fov: 100 },
        pan: { x: 0, y: 0, fov: 100 },
        north: { x: 0, y: 0, fov: 100 },
        BG_8_Balcony: { x: 0, y: 0, fov: 76 },
        BG_9_Balcony: { x: 0, y: 0, fov: 76 },
        BG_10_Balcony: { x: 0, y: 0, fov:76 },
        BG_11_Balcony: { x: 0, y: 0, fov:76 },
        BG_12_Balcony: { x: 0, y: 0, fov:76 },
        BG_13_Balcony: { x: 0, y: 0, fov:76 },
        BG_14_Balcony: { x: 0, y: 0, fov:76 },
        BG_15_Balcony: { x: 0, y: 0, fov:76 },
        BG_16_Balcony: { x: 0, y: 0, fov:76 },
        BG_17_Balcony: { x: 0, y: 0, fov:76 }
    };
    const params = new URLSearchParams(location.search);
    const status = document.getElementById('tourStatus');
    const pills = [...document.querySelectorAll('.tour-pill[data-room]')];
    const hasScene = room => Object.hasOwn(scenes, room);
    let currentRoom = '';
    const roomHistory = [];
    let viewer;

    function showStatus(message) {
        status.textContent = message;
        status.hidden = !message;
    }
    document.getElementById('floorMapBtn').addEventListener('click', () => {
        const destination = new URL('../../Floor/Tower-BF.html', location.href);
        for (const key of ['floor', 'unit']) {
            const value = params.get(key) || sessionStorage.getItem(key === 'floor' ? 'selectedFloor' : 'selectedUnit');
            if (value) destination.searchParams.set(key, value);
        }
        destination.searchParams.set('tower', 'B');
        location.href = destination.href;
    });
    document.getElementById('backBtn').addEventListener('click', () => {
        if (roomHistory.length > 1) {
            roomHistory.pop();
            goToRoom(roomHistory.at(-1), false);
        } else if (history.length > 1) {
            history.back();
        } else {
            location.href = '../../Tower_B.html';
        }
    });
    const nav = document.getElementById('tourNav');
    const left = document.getElementById('scrollArrowLeft');
    const right = document.getElementById('scrollArrow');
    function updateArrows() {
        left.classList.toggle('hidden', nav.scrollLeft <= 6);
        right.classList.toggle('hidden', nav.scrollLeft + nav.clientWidth >= nav.scrollWidth - 6);
    }
    for (const [button, direction] of [[left, -1], [right, 1]]) {
        button.addEventListener('click', () => nav.scrollBy({ left: direction * Math.max(220, nav.clientWidth * 0.55), behavior: 'smooth' }));
    }
    nav.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
    window.addEventListener('load', updateArrows);
    requestAnimationFrame(updateArrows);

    try {
        viewer = new PANOLENS.Viewer({ container: document.getElementById('viewer'), controlBar: false });
    } catch (error) {
        showStatus('The 360° viewer could not start. Please reload with WebGL enabled.');
        console.error('Unable to start the Tower B tour:', error);
        return;
    }
    viewer.camera.fov = 100;
    viewer.camera.updateProjectionMatrix();
    const panoramas = {};
    for (const [key, scene] of Object.entries(scenes)) {
        const panorama = new PANOLENS.ImagePanorama(`images/${scene.image}.webp`);
        panorama.fadeDuration = 400;
        let usingJpg = false;
        let upgrading = false;
        panorama.addEventListener('error', () => {
            if (!usingJpg) {
                usingJpg = true;
                panorama.load(`images/${scene.image}.jpg`);
            } else if (currentRoom === key) {
                showStatus(`${scene.name} could not load. Please choose another view or reload.`);
            }
        });
        panorama.addEventListener('load', () => {
            if (currentRoom === key) showStatus('');
            if (usingJpg || upgrading) return;
            upgrading = true;
            new THREE.TextureLoader().load(`images/${scene.image}.jpg`, texture => {
                if (!panorama.material) { texture.dispose(); return; }
                const preview = panorama.material.map;
                if (preview) {
                    for (const property of ['encoding', 'flipY', 'wrapS', 'wrapT', 'minFilter', 'magFilter', 'anisotropy']) {
                        texture[property] = preview[property];
                    }
                }
                texture.needsUpdate = true;
                panorama.material.map = texture;
                panorama.material.needsUpdate = true;
                preview?.dispose();
            }, undefined, () => { /* Keep the WebP preview if the JPG is unavailable. */ });
        });
        panoramas[key] = panorama;
        viewer.add(panorama);
    }
    const hotspotIcon = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><circle cx="64" cy="64" r="59" fill="#2F4539" stroke="#d9c89f" stroke-width="3"/><text x="64" y="68" text-anchor="middle" font-family="Arial,sans-serif" font-weight="bold" font-size="34" fill="white">360°</text><path d="M35 84 Q64 105 93 84 M84 84 H93 V93" fill="none" stroke="#d9c89f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    );
    const groundHotspotIcon = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><ellipse cx="64" cy="78" rx="53" ry="27" fill="#18372ed9" stroke="#fff" stroke-width="6"/><ellipse cx="64" cy="78" rx="37" ry="18" fill="#ffffff40"/><path d="M43 80 L64 62 L85 80 M64 64 V94" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    );
    const roomMarkers = new Map();
    for (const [room, hotspots] of Object.entries(balconyHotspots)) {
        const markers = [];
        roomMarkers.set(room, markers);
        for (const { label, target, href, x = 0, y = 0, size = 300 } of hotspots) {
            if (!href && !hasScene(target)) continue;
            const groundHotspot = Boolean(target?.endsWith('_Balcony_2'));
            const hotspot = new PANOLENS.Infospot(size, groundHotspot ? groundHotspotIcon : hotspotIcon);
            const horizontal = x * Math.PI / 180;
            const vertical = Math.max(-89, Math.min(89, groundHotspot ? -28 : y)) * Math.PI / 180;
            const radius = 5000;
            hotspot.position.set(
                radius * Math.cos(vertical) * Math.cos(horizontal),
                radius * Math.sin(vertical),
                radius * Math.cos(vertical) * Math.sin(horizontal)
            );
            hotspot.addHoverText(groundHotspot ? label.replace(/^360°\s*—\s*/, '') : label);
            hotspot.addEventListener('click', () => {
                if (href) { if (!href.startsWith('#360-')) location.href = href; }
                else goToRoom(target);
            });
            window.applyHotspotPosition?.(room, target, markers.length, hotspot, {
                x, y: groundHotspot ? -28 : y, size
            });
            markers.push(hotspot);
        }
    }
    // PANOLENS attaches hover text to the viewer DOM, outside the scene mesh.
    function clearHoverLabel(marker) {
        marker.unlockHoverElement?.();
        marker.onHoverEnd?.();
        if (marker.element) marker.element.style.display = 'none';
    }
    window.addEventListener('pagehide', () => {
        for (const marker of roomMarkers.get(currentRoom) || []) clearHoverLabel(marker);
    });
    function goToRoom(room, remember = true) {
        if (!hasScene(room) || room === currentRoom) return;
        // Both panoramas may render during the fade; only the selected one owns live icons.
        for (const marker of roomMarkers.get(currentRoom) || []) {
            clearHoverLabel(marker);
            panoramas[currentRoom].remove(marker);
        }
        for (const marker of roomMarkers.get(room) || []) panoramas[room].add(marker);
        currentRoom = room;
        if (remember) roomHistory.push(room);
        const panorama = panoramas[room];
        showStatus(panorama.loaded ? '' : `Loading ${scenes[room].name}…`);
        viewer.setPanorama(panorama);
        const cameraView = cameraViews[room] || { x: 0, y: 0, fov: 100 };
        const yaw = cameraView.x * Math.PI / 180;
        const pitch = Math.max(-89, Math.min(89, cameraView.y)) * Math.PI / 180;
        viewer.tweenControlCenter(new THREE.Vector3(
            5000 * Math.cos(pitch) * Math.cos(yaw),
            5000 * Math.sin(pitch),
            5000 * Math.cos(pitch) * Math.sin(yaw)
        ), 0);
        viewer.camera.fov = Math.max(30, Math.min(120, cameraView.fov));
        viewer.camera.updateProjectionMatrix();
        document.getElementById('cardName').textContent = scenes[room].name;
        document.getElementById('roomInfoCard').classList.add('visible');
        // Balcony views belong to the same shop as their interior panorama.
        const shopRoom = ({"BG_8_Balcony":"apple","BG_9_Balcony":"skincare","BG_10_Balcony":"cafe","BG_11_Balcony":"udd","BG_12_Balcony":"pizza","BG_13_Balcony":"sunglass","BG_14_Balcony":"south","BG_15_Balcony":"tea","BG_16_Balcony":"pan","BG_17_Balcony":"north","BG_10_Balcony_2":"cafe","BG_12_Balcony_2":"pizza","BG_14_Balcony_2":"south","BG_15_Balcony_2":"tea","BG_16_Balcony_2":"pan","BG_17_Balcony_2":"north","BG_8_Balcony_2":"apple","BG_9_Balcony_2":"skincare"})[room] || room;
        for (const pill of pills) {
            const active = pill.dataset.room === shopRoom;
            pill.classList.toggle('active', active);
            pill.setAttribute('aria-pressed', String(active));
        }
        window.fortmenTownsquareAnalytics?.trackRoom(room, { tower: 'B' });
        window.dispatchEvent(new CustomEvent('fortmen-townsquare:panorama-change', { detail: { room, tower: 'B' } }));
    }
    for (const pill of pills) pill.addEventListener('click', () => goToRoom(pill.dataset.room));
    const requestedRoom = params.get('room') === 'restaurent' ? 'restaurant' : params.get('room');
    goToRoom(hasScene(requestedRoom) ? requestedRoom : "apple");
})();
