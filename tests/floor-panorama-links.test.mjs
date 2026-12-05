import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { runInNewContext } from 'node:vm';

for (const tower of ['A', 'B', 'C']) {
    test(`Tower ${tower}: shop shapes link to their panoramas with floor context`, t => {
        for (const floor of [0, 1, 2]) {
            const file = new URL(`../map/IPX/Subpages/Floor/Tower-${tower}F${floor || ''}.html`, import.meta.url);
            const folder = `Tower-${tower}${floor ? (tower === 'A' ? '-' : ' - ') + floor : ''}`;
            const tourSource = readFileSync(new URL(`../${folder}/360/tour.js`, file), 'utf8');
            const sceneDefinition = tourSource.match(/const scenes = (\{[\s\S]*?\n\s*\});/)[1];
            const scenes = runInNewContext('(' + sceneDefinition + ')');
            const dom = new JSDOM(readFileSync(file, 'utf8'), {
                url: `https://example.test/map/IPX/Subpages/Floor/Tower-${tower}F${floor || ''}.html?floor=32`,
                runScripts: 'outside-only'
            });
            t.after(() => dom.window.close());
            const { window } = dom;
            assert.doesNotMatch(readFileSync(file, 'utf8'), /<strong>Penthouse<\/strong>/);
            const hotspots = [...window.document.querySelectorAll('.Cutout path[data-dimensions]')]
                .filter(shop => !/reserved/i.test(shop.id));
            const expectedCounts = { A: [6, 6, 0], B: [10, 10, 3], C: [7, 0, 0] };
            assert.equal(hotspots.filter(shop => shop.closest('a[href]')).length, expectedCounts[tower][floor]);
            for (const hotspot of hotspots) {
                const link = hotspot.closest('a[href]');
                if (!link) continue;
                assert.equal(link.namespaceURI, 'http://www.w3.org/2000/svg');
                const target = new URL(link.getAttribute('href'), window.location.href);
                assert.equal(decodeURIComponent(target.pathname), `/map/IPX/Subpages/${folder}/360/Typical.html`);
                assert.equal(target.searchParams.get('tower'), tower);
                assert.equal(target.searchParams.get('floor'), String(floor + 1));
                const room = target.searchParams.get('room');
                if (tower === 'B' && floor === 2) {
                    const interiors = { Restaurant: 'restaurant', 'Restaurant 2': 'restaurant_1', 'Game Zone': 'game' };
                    assert.equal(room, interiors[hotspot.id]);
                } else {
                    assert.match(room, /_Balcony$/);
                }
                assert.ok(Object.hasOwn(scenes, room), `${hotspot.id} must open a defined panorama scene`);
                if (/salon/i.test(hotspot.id)) assert.equal(room, 'B1_8_Balcony');
                if (hotspot.id === 'Oud') assert.equal(room, 'BG_11_Balcony');
                assert.ok(existsSync(new URL(`../${folder}/360/Typical.html`, file)));
            }
        }
    });
}
