(function (global) {
    'use strict';
    if (global.__heavenWinterInit) return;
    global.__heavenWinterInit = true;

    function initWinterSnow() {
        if (!document.body) return;
        if (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        var canvas = document.createElement('canvas');
        canvas.id = 'heaven-winter-snow';
        canvas.setAttribute('aria-hidden', 'true');
        canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:5;opacity:0.72;';
        document.body.appendChild(canvas);

        var ctx = canvas.getContext('2d');
        if (!ctx) return;

        var width = 0;
        var height = 0;
        var dpr = 1;
        var flakes = [];

        function createFlake(randomY) {
            var isGoldFlake = Math.random() < 0.22;
            return {
                x: Math.random() * (width || global.innerWidth || 1200),
                y: randomY ? Math.random() * (height || global.innerHeight || 800) : -8,
                r: isGoldFlake ? (Math.random() * 1.4 + 0.9) : (Math.random() * 1.8 + 0.7),
                vx: (Math.random() - 0.5) * 0.35,
                vy: Math.random() * 0.7 + 0.35,
                alpha: isGoldFlake ? (Math.random() * 0.35 + 0.2) : (Math.random() * 0.45 + 0.18),
                phase: Math.random() * Math.PI * 2,
                gold: isGoldFlake
            };
        }

        function resize() {
            dpr = Math.min(global.devicePixelRatio || 1, 2);
            width = global.innerWidth || document.documentElement.clientWidth || 1200;
            height = global.innerHeight || document.documentElement.clientHeight || 800;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            var targetCount = Math.min(54, Math.max(24, Math.floor(width / 28)));
            while (flakes.length < targetCount) flakes.push(createFlake(true));
            if (flakes.length > targetCount) flakes.length = targetCount;
        }

        resize();
        global.addEventListener('resize', resize, { passive: true });

        var paused = false;
        document.addEventListener('visibilitychange', function () {
            paused = document.hidden;
        });

        function tick() {
            if (!paused) {
                ctx.clearRect(0, 0, width, height);
                for (var i = 0; i < flakes.length; i++) {
                    var f = flakes[i];
                    f.phase += 0.015;
                    f.x += f.vx + Math.sin(f.phase) * 0.25;
                    f.y += f.vy;

                    if (f.y > height + 10) {
                        flakes[i] = createFlake(false);
                        continue;
                    }
                    if (f.x > width + 8) f.x = -8;
                    else if (f.x < -8) f.x = width + 8;

                    ctx.beginPath();
                    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                    ctx.fillStyle = f.gold
                        ? ('rgba(218, 181, 76, ' + f.alpha + ')')
                        : ('rgba(241, 245, 249, ' + f.alpha + ')');
                    ctx.fill();
                }
            }
            global.requestAnimationFrame(tick);
        }

        global.requestAnimationFrame(tick);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initWinterSnow);
    } else {
        initWinterSnow();
    }
})(typeof window !== 'undefined' ? window : globalThis);
