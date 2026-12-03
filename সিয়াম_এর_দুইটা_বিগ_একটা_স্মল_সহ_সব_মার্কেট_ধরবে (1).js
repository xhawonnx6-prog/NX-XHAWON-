// ==UserScript==
// @name         𝗡𝗫 𝗫𝗛𝗔𝗪𝗢𝗡 – WINGO 30S (মার্কেট ফ্লো + জিগজ্যাগ AI + BBS/SSB চক্র v50)
// @namespace    http://tampermonkey.net/
// @version      50.0.0
// @description  মার্কেট ফ্লো + ৬টি চার্ট + ফলো + জিগজ্যাগ + BBS/SSB চক্র প্যাটার্ন + অটো ট্রেড
// @author       𝗡𝗫 𝗫𝗛𝗔𝗪𝗢𝗡
// @match        *://*/*
// @grant        none
// ==/UserScript==

(function() {
    ['siamUltimateWrapper', 'siamFloatBadge', 'siamScannerOverlay', 'siamMultiScanner', 'siamResultPopup', 'siamExternalScript'].forEach(function(id) {
        var el = document.getElementById(id);
        if (el) el.remove();
    });

    var style = document.createElement('style');
    style.innerHTML = `
        @keyframes auraUltraGlow {
            0%   { border-color: #00ffcc; box-shadow: 0 0 16px rgba(0,255,204,0.7), inset 0 0 6px rgba(0,255,204,0.3); }
            50%  { border-color: #ffaa00; box-shadow: 0 0 16px rgba(255,170,0,0.7), inset 0 0 6px rgba(255,170,0,0.3); }
            100% { border-color: #00ffcc; box-shadow: 0 0 16px rgba(0,255,204,0.7), inset 0 0 6px rgba(0,255,204,0.3); }
        }
        @keyframes auraBadgePulse {
            0%, 100% { transform: translateX(-50%) scale(1); box-shadow: 0 0 14px rgba(0,255,204,0.9); }
            50%      { transform: translateX(-50%) scale(1.04); box-shadow: 0 0 22px rgba(255,170,0,1); }
        }
        @keyframes scanVAnim { 0% { top: -5%; opacity: 1; } 100% { top: 105%; opacity: 0.2; } }
        @keyframes scanHAnim { 0% { left: -5%; opacity: 1; } 100% { left: 105%; opacity: 0.2; } }
        @keyframes popupZoom {
            0% { transform: translate(-50%, -50%) scale(0.2); opacity: 0; filter: blur(10px); }
            50% { transform: translate(-50%, -50%) scale(1.15); opacity: 1; filter: blur(0); }
            100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
        }
        #siamResultPopup {
            position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 2147483647;
            font-family: 'Orbitron', monospace; font-size: 30px; font-weight: 900; text-align: center;
            pointer-events: none; display: none; text-shadow: 0 0 24px currentColor, 0 0 48px currentColor;
        }
        #siamMultiScanner {
            position: fixed; inset: 0; z-index: 2147483645; pointer-events: none; display: none; overflow: hidden;
            background: radial-gradient(circle at center, rgba(5, 10, 15, 0.08), rgba(0,0,0,0.45));
        }
        .siam-scan-line { position: absolute; pointer-events: none; }
        .siam-scan-v { width: 100%; height: 2px; background: linear-gradient(90deg, transparent, #00ffcc, #ffaa00, transparent); box-shadow: 0 0 14px #00ffcc, 0 0 22px #ffaa00; }
        .siam-scan-h { height: 100%; width: 2px; background: linear-gradient(180deg, transparent, #00ffcc, #ffaa00, transparent); box-shadow: 0 0 14px #00ffcc, 0 0 22px #ffaa00; }
        .scan-down  { animation: scanVAnim 0.6s linear infinite; }
        .scan-up    { animation: scanVAnim 0.6s linear infinite; animation-direction: reverse; animation-delay: 0.1s; }
        .scan-right { animation: scanHAnim 0.6s linear infinite; animation-delay: 0.2s; }
        .scan-left  { animation: scanHAnim 0.6s linear infinite; animation-direction: reverse; animation-delay: 0.3s; }
        #siamUltimateWrapper {
            position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
            z-index: 2147483646; display: flex; align-items: flex-start; gap: 3px;
            font-family: 'Rajdhani', 'Orbitron', sans-serif;
        }
        #siamMainPanel {
            width: 195px; background: rgba(5, 10, 15, 0.95) !important;
            border: 1.5px solid #00ffcc; border-radius: 10px; padding: 4px; text-align: center; color: #fff;
            animation: auraUltraGlow 4s infinite; position: relative; overflow: hidden; box-sizing: border-box;
            box-shadow: 0 8px 20px rgba(0,0,0,0.5);
        }
        .siam-header {
            background: rgba(0, 0, 0, 0.25) !important; border: 1px solid #ffaa00; color: #ffaa00;
            font-size: 7px; font-weight: 900; padding: 2px 4px; border-radius: 6px; margin-bottom: 3px;
            display: flex; justify-content: space-between; align-items: center; cursor: grab;
            font-family: 'Orbitron', monospace;
        }
        .siam-sub-title {
            background: rgba(0, 0, 0, 0.25); border: 1px solid #00ffcc; color: #00ffcc;
            font-size: 6px; font-weight: 800; padding: 1px; border-radius: 4px; margin-bottom: 3px;
            font-family: 'Orbitron', monospace; letter-spacing: 0.5px;
        }
        .siam-start-btn {
            width: 100%; background: linear-gradient(90deg, #ff3366, #cc0033); color: #fff; border: none;
            padding: 4px; border-radius: 5px; font-weight: 900; font-size: 7px; cursor: pointer;
            letter-spacing: 0.8px; font-family: 'Orbitron', monospace; box-shadow: 0 0 10px rgba(255,51,102,0.7);
        }
        #siamSideHideBtn {
            background: linear-gradient(135deg, #00ffcc, #ffaa00); border: 1.5px solid #00ffcc; color: #000;
            font-family: 'Orbitron', monospace; font-size: 6px; font-weight: 900; padding: 6px 3px;
            border-radius: 7px; cursor: pointer; writing-mode: vertical-rl; text-orientation: mixed;
        }
        #siamFloatBadge {
            position: fixed; top: 8px; left: 50%; z-index: 2147483647;
            background: rgba(10, 15, 22, 0.9); border: 1.5px solid #00ffcc; border-radius: 8px;
            padding: 4px 10px; color: #00ffcc; font-family: 'Orbitron', monospace; font-size: 7px;
            font-weight: 900; cursor: pointer; display: none; text-align: center; animation: auraBadgePulse 2s infinite;
        }
        .siam-info-row { display:flex; justify-content:space-between; align-items:center; background:rgba(0,0,0,0.2); padding:2px 5px; border-radius:5px; border:1px solid #00ffcc; margin-bottom:3px; }
        .siam-info-row span:first-child { font-size:6px; color:#00ffcc; font-weight:700; font-family:Orbitron,monospace; }
        .siam-info-row input { width:44px; background:rgba(0,0,0,0.4); border:1px solid #00ffcc; color:#00ffcc; text-align:center; border-radius:3px; padding:1px; font-weight:700; font-family:Orbitron,monospace; font-size:7px; }
        .siam-stat-line { display:flex; justify-content:space-between; font-size:6px; margin-bottom:1px; align-items:center; }
        .siam-stat-line span:first-child { color:#00ffcc; font-weight:700; font-family:Orbitron,monospace; }

        .siam-money-box {
            display:flex; justify-content:space-between; align-items:center;
            background: rgba(0,255,204,0.12); border: 1.2px solid #00ffcc;
            padding: 2px 5px; border-radius: 5px; margin: 3px 0;
            box-shadow: 0 0 8px rgba(0,255,204,0.4);
        }
        .siam-money-box .label { font-size: 7px; color: #ffaa00; font-weight: 900; font-family: Orbitron, monospace; }
        #siamMoneyView { color: #00ffcc; font-weight: 900; font-size: 11px; font-family: Orbitron, monospace; text-shadow: 0 0 8px #00ffcc; }

        .siam-step-box {
            display:flex; justify-content:space-between; align-items:center;
            background: rgba(255,51,102,0.15); border: 1.2px solid #ff3366;
            padding: 2px 5px; border-radius: 5px; margin: 3px 0;
            box-shadow: 0 0 8px rgba(255,51,102,0.4);
        }
        .siam-step-box .label { font-size: 8px; color: #ffaa00; font-weight: 900; font-family: Orbitron, monospace; }
        #siamStepView { color: #ff3366; font-weight: 900; font-size: 12px; font-family: Orbitron, monospace; text-shadow: 0 0 10px #ff3366; }

        .siam-max-box { display:flex; justify-content:space-between; align-items:center; padding: 1px 3px; margin-bottom: 1px; }
        .siam-max-box .label { font-size: 7px; font-weight: 800; font-family: Orbitron, monospace; }
        #siamMaxWinView { color: #00ffcc; font-weight: 900; font-size: 10px; font-family: Orbitron, monospace; text-shadow: 0 0 8px #00ffcc; }
        #siamMaxLossView { color: #ff3366; font-weight: 900; font-size: 10px; font-family: Orbitron, monospace; text-shadow: 0 0 8px #ff3366; }

        .siam-chart-mini {
            display: flex; justify-content: space-between; align-items: center;
            background: rgba(0,0,0,0.35); border: 1px solid #ff00ff;
            padding: 1px 4px; border-radius: 4px; margin: 1px 0;
            font-family: 'Orbitron', monospace; font-size: 5.5px;
        }
        .siam-chart-mini .lbl { color: #ff00ff; font-weight: 900; font-size: 5.5px; }
        .siam-chart-mini .pat { color: #00ffcc; font-weight: 900; font-size: 5.5px; letter-spacing: 0.3px; }
        .siam-chart-mini .match { color: #ffaa00; font-weight: 900; font-size: 5.5px; }
        .siam-chart-mini.hit { border-color: #ffaa00; box-shadow: 0 0 6px rgba(255,170,0,0.7); background: rgba(255,170,0,0.08); }

        .siam-follow-row {
            display: flex; justify-content: space-between; align-items: center;
            background: rgba(0,255,136,0.15); border: 1.3px solid #00ff88;
            padding: 2px 5px; border-radius: 5px; margin: 2px 0;
            font-family: 'Orbitron', monospace; font-size: 6px;
            box-shadow: 0 0 8px rgba(0,255,136,0.4);
        }
        .siam-follow-row .lbl { color: #00ff88; font-weight: 900; font-size: 6px; }
        .siam-follow-row .val { color: #ffaa00; font-weight: 900; font-size: 6.5px; }
        .siam-follow-row.active { box-shadow: 0 0 12px rgba(0,255,136,0.9); background: rgba(0,255,136,0.25); }

        /* 🔁 নতুন চক্র ইন্ডিকেটর (BBS / SSB) */
        .siam-cycle-mini {
            display: flex; justify-content: space-between; align-items: center;
            background: rgba(255, 0, 255, 0.15); border: 1.3px solid #ff00ff;
            padding: 1px 4px; border-radius: 4px; margin: 1px 0;
            font-family: 'Orbitron', monospace; font-size: 5.5px;
            box-shadow: 0 0 8px rgba(255, 0, 255, 0.5);
        }
        .siam-cycle-mini .lbl { color: #ff00ff; font-weight: 900; font-size: 5.5px; }
        .siam-cycle-mini .val { color: #00ffcc; font-weight: 900; font-size: 6px; letter-spacing: 0.3px; }
        .siam-cycle-mini.hit { box-shadow: 0 0 14px rgba(255, 0, 255, 0.9); background: rgba(255, 0, 255, 0.25); }

        .siam-double-mini {
            display: flex; justify-content: space-between; align-items: center;
            background: rgba(0,0,0,0.35); border: 1px solid #00ff88;
            padding: 1px 4px; border-radius: 4px; margin: 1px 0;
            font-family: 'Orbitron', monospace; font-size: 5.5px;
        }
        .siam-double-mini .lbl { color: #00ff88; font-weight: 900; font-size: 5.5px; }
        .siam-double-mini .pat { color: #ffaa00; font-weight: 900; font-size: 5.5px; letter-spacing: 0.3px; }
        .siam-double-mini.hit { border-color: #00ff88; box-shadow: 0 0 6px rgba(0,255,136,0.7); }
    `;
    document.head.appendChild(style);

    var multiScanner = document.createElement('div');
    multiScanner.id = 'siamMultiScanner';
    multiScanner.innerHTML = `
        <div class="siam-scan-line siam-scan-v scan-down"></div>
        <div class="siam-scan-line siam-scan-v scan-up" style="bottom:0; top:auto;"></div>
        <div class="siam-scan-line siam-scan-h scan-right"></div>
        <div class="siam-scan-line siam-scan-h scan-left" style="right:0; left:auto;"></div>
    `;
    document.body.appendChild(multiScanner);

    var popupDiv = document.createElement('div');
    popupDiv.id = 'siamResultPopup';
    document.body.appendChild(popupDiv);

    var floatBadge = document.createElement('div');
    floatBadge.id = 'siamFloatBadge';
    floatBadge.onclick = function() { window.siamRestorePanel(); };
    floatBadge.innerText = "👑 𝗡𝗫 𝗫𝗛𝗔𝗪𝗢𝗡 👑";
    document.body.appendChild(floatBadge);

    var wrapper = document.createElement('div');
    wrapper.id = 'siamUltimateWrapper';
    wrapper.innerHTML = `
        <div id="siamMainPanel">
            <div class="siam-header" id="siamDragHeader">
                <span>👑 𝗡𝗫 𝗫𝗛𝗔𝗪𝗢𝗡 👑</span>
                <span style="cursor:pointer; font-weight:900;" onclick="document.getElementById('siamUltimateWrapper').remove();document.getElementById('siamFloatBadge').remove();document.getElementById('siamMultiScanner').remove();document.getElementById('siamResultPopup').remove();">✕</span>
            </div>
            <div class="siam-sub-title">🤖 NX AI স্মার্ট ইঞ্জিন v50 🤖</div>
            <div style="border:1px solid #ffaa00; color:#ffaa00; font-family:'Orbitron',monospace; font-size:6.5px; font-weight:800; padding:2px; border-radius:5px; margin-bottom:3px; background:rgba(0,0,0,0.2);">🔥 WINGO 30 সেকেন্ড 🔥</div>
            <div class="siam-info-row">
                <span>বেস অ্যামাউন্ট:</span>
                <input type="number" id="siamCustomBetInput" value="100">
            </div>
            <button id="siamStartBtn" class="siam-start-btn" onclick="window.siamToggleEngine()">START_AI_ENGINE()</button>

            <div id="siamDetailStats" style="display:none; margin-top:3px; font-size:6px; text-align:left; background:rgba(0,0,0,0.3); padding:3px; border-radius:5px; border:1px dashed #00ffcc; color:#fff; line-height:1.3;">
                <div class="siam-stat-line"><span>পিরিয়ড:</span><span id="siamPeriodView" style="color:#ffaa00; font-weight:bold;">...</span></div>
                <div class="siam-stat-line"><span>ক্লক:</span><span id="siamTimerView" style="color:#00ffcc; font-weight:bold;">00:30</span></div>
                <div class="siam-stat-line"><span>লজিক:</span><span id="siamLogicView" style="color:#ff00ff; font-weight:bold;">মার্কেট ফ্লো</span></div>
                <div class="siam-stat-line"><span>প্যাটার্ন:</span><span id="siamPatternView" style="color:#00ffcc; font-weight:bold; text-align:right;">-</span></div>
                <div class="siam-stat-line"><span>AI সিগন্যাল:</span><span id="siamSignalView" style="color:#ffaa00; font-weight:bold;">অপেক্ষা</span></div>

                <!-- 🔥 ফলো প্রাইওরিটি ইন্ডিকেটর -->
                <div class="siam-follow-row" id="siamFollowRow">
                    <span class="lbl">🔥 ফলো:</span>
                    <span class="val" id="siamFollowView">-</span>
                </div>

                <!-- 🔁 BBS / SSB চক্র ইন্ডিকেটর (নতুন) -->
                <div class="siam-cycle-mini" id="siamCycleRow" style="display:none;">
                    <span class="lbl">🔁 চক্র:</span>
                    <span class="val" id="siamCycleView">-</span>
                </div>

                <!-- 🎯 ৬টি চার্ট -->
                <div class="siam-chart-mini" id="siamChartRowA">
                    <span class="lbl">A:</span>
                    <span class="pat">S B B B S S S B B B</span>
                    <span class="match" id="siamChartMatchA">0/10</span>
                </div>
                <div class="siam-chart-mini" id="siamChartRowB">
                    <span class="lbl">B:</span>
                    <span class="pat">B S S S B B B S S S</span>
                    <span class="match" id="siamChartMatchB">0/10</span>
                </div>
                <div class="siam-chart-mini" id="siamChartRowC">
                    <span class="lbl">C:</span>
                    <span class="pat">S S S B S S B B S S S B</span>
                    <span class="match" id="siamChartMatchC">0/12</span>
                </div>
                <div class="siam-chart-mini" id="siamChartRowD">
                    <span class="lbl">D:</span>
                    <span class="pat">B B B S B B S S B B B S</span>
                    <span class="match" id="siamChartMatchD">0/12</span>
                </div>
                <div class="siam-chart-mini" id="siamChartRowE">
                    <span class="lbl">E:</span>
                    <span class="pat">S B B S S S B S S B</span>
                    <span class="match" id="siamChartMatchE">0/10</span>
                </div>
                <div class="siam-chart-mini" id="siamChartRowF">
                    <span class="lbl">F:</span>
                    <span class="pat">B S S B B B S B B S</span>
                    <span class="match" id="siamChartMatchF">0/10</span>
                </div>

                <!-- 🔥 ডাবল মার্কেট প্যাটার্ন মিনি রো -->
                <div class="siam-double-mini" id="siamDoubleRow">
                    <span class="lbl">DM:</span>
                    <span class="pat" id="siamDoublePat">B,B→S,S / S,S→B,B</span>
                    <span class="match" id="siamDoubleMatch">0/8</span>
                </div>

                <!-- 💰 স্টেপ টাকা -->
                <div class="siam-money-box">
                    <span class="label">💰 স্টেপ টাকা:</span>
                    <span id="siamMoneyView">৳100</span>
                </div>

                <!-- 📊 ধাপ -->
                <div class="siam-step-box">
                    <span class="label">📊 ধাপ:</span>
                    <span id="siamStepView">0</span>
                </div>

                <div style="border-top:1px dashed #00ffcc; margin-top:2px; padding-top:2px;">
                    <div class="siam-stat-line"><span>ট্রেড:</span><span id="siamTotalTradeView" style="color:#ffaa00; font-weight:bold;">0</span></div>
                    <div class="siam-stat-line"><span>জয়:</span><span id="siamWinView" style="color:#00ffcc; font-weight:bold;">0</span></div>
                    <div class="siam-stat-line"><span>হার:</span><span id="siamLossView" style="color:#ff3366; font-weight:bold;">0</span></div>

                    <div class="siam-max-box">
                        <span class="label" style="color:#00ffcc;">🏆 সর্বোচ্চ জয়:</span>
                        <span id="siamMaxWinView">0</span>
                    </div>
                    <div class="siam-max-box">
                        <span class="label" style="color:#ff3366;">⚠️ সর্বোচ্চ হার:</span>
                        <span id="siamMaxLossView">0</span>
                    </div>
                </div>
                <div style="margin-top:2px; text-align:center; background:rgba(0,0,0,0.3); padding:2px; border-radius:4px; border:1px solid #ffaa00; font-size:6px;">অবস্থা: <span id="siamStatText" style="color:#ffaa00; font-weight:bold;">বন্ধ</span></div>
            </div>
        </div>
        <button id="siamSideHideBtn" onclick="window.siamHidePanel()">লুকান</button>
    `;
    document.body.appendChild(wrapper);

    var wrapperEl = document.getElementById('siamUltimateWrapper');
    var fBadge = document.getElementById('siamFloatBadge');
    var header = document.getElementById('siamDragHeader');
    var isDragging = false, startX, startY, initialX, initialY;

    header.onmousedown = header.ontouchstart = function(e) {
        isDragging = true;
        var clientX = e.touches ? e.touches[0].clientX : e.clientX;
        var clientY = e.touches ? e.touches[0].clientY : e.clientY;
        startX = clientX; startY = clientY;
        initialX = wrapperEl.offsetLeft; initialY = wrapperEl.offsetTop;
        e.preventDefault();
    };
    document.onmousemove = document.ontouchmove = function(e) {
        if (!isDragging) return;
        var clientX = e.touches ? e.touches[0].clientX : e.clientX;
        var clientY = e.touches ? e.touches[0].clientY : e.clientY;
        requestAnimationFrame(function() {
            wrapperEl.style.left = (initialX + (clientX - startX)) + 'px';
            wrapperEl.style.top = (initialY + (clientY - startY)) + 'px';
            wrapperEl.style.transform = 'translateX(0)';
        });
    };
    document.onmouseup = document.ontouchend = function() { isDragging = false; };

    window.siamHidePanel = function() { wrapperEl.style.display = 'none'; fBadge.style.display = 'block'; };
    window.siamRestorePanel = function() { fBadge.style.display = 'none'; wrapperEl.style.display = 'flex'; };

    function triggerAuraScan(duration) {
        var scanner = document.getElementById('siamMultiScanner');
        if (!scanner) return;
        scanner.style.display = 'block';
        setTimeout(function() { scanner.style.display = 'none'; }, duration || 2000);
    }

    function showAuraResultPopup(type) {
        var popup = document.getElementById('siamResultPopup');
        if (!popup) return;
        if (type === 'WIN') { popup.innerText = "👑 জয় 🎯"; popup.style.color = "#00ffcc"; }
        else { popup.innerText = "❌ হার 👑"; popup.style.color = "#ff3366"; }
        popup.style.display = 'block';
        popup.style.animation = 'none';
        popup.offsetHeight;
        popup.style.animation = 'popupZoom 1.2s ease-in-out forwards';
        setTimeout(function() { popup.style.display = 'none'; }, 1200);
    }

    var isEngineRunning = false;
    var activePeriod = null;
    var activePick = "BIG";
    var betExecutedForPeriod = null;
    var winCount = 0, lossCount = 0, currentStep = 0;
    var totalTrade = 0;
    var maxWinStreak = 0, maxLossStreak = 0;
    var currentWinStreak = 0, currentLossStreak = 0;
    var lastPredictionResult = null;

    // ==========================================
    // 🎯 ৬টি চার্ট প্যাটার্ন
    // ==========================================
    var CHART_A = ["SMALL","BIG","BIG","BIG","SMALL","SMALL","SMALL","BIG","BIG","BIG"];
    var CHART_B = ["BIG","SMALL","SMALL","SMALL","BIG","BIG","BIG","SMALL","SMALL","SMALL"];
    var CHART_C = ["SMALL","SMALL","SMALL","BIG","SMALL","SMALL","BIG","BIG","SMALL","SMALL","SMALL","BIG"];
    var CHART_D = ["BIG","BIG","BIG","SMALL","BIG","BIG","SMALL","SMALL","BIG","BIG","BIG","SMALL"];
    var CHART_E = ["SMALL","BIG","BIG","SMALL","SMALL","SMALL","BIG","SMALL","SMALL","BIG"];
    var CHART_F = ["BIG","SMALL","SMALL","BIG","BIG","BIG","SMALL","BIG","BIG","SMALL"];

    var CHARTS = [
        { name: "A", arr: CHART_A },
        { name: "B", arr: CHART_B },
        { name: "C", arr: CHART_C },
        { name: "D", arr: CHART_D },
        { name: "E", arr: CHART_E },
        { name: "F", arr: CHART_F }
    ];

    // ==========================================
    // 🔁 BBS / SSB চক্র প্যাটার্ন — সর্বোচ্চ প্রাধান্য (v50)
    // BBS চক্র: B B S B B S B B S ...
    // SSB চক্র: S S B S S B S S B ...
    // ৬টি আইটেমের স্লাইডিং উইন্ডো দিয়ে চক্রের যেকোনো অবস্থান ধরা হয়
    // ==========================================
    function getCyclePatternPrediction(types) {
        if (types.length < 6) return null;
        var w0 = types[0], w1 = types[1], w2 = types[2];
        var w3 = types[3], w4 = types[4], w5 = types[5];

        // ===== BBS চক্র (B B S | B B S | B B S ...) =====
        // উইন্ডো ১: S B B | S B B (নতুন চক্র শুরু → BIG)
        if (w0==="SMALL" && w1==="BIG" && w2==="BIG" && w3==="SMALL" && w4==="BIG" && w5==="BIG") {
            return { pick: "BIG", pattern: "BBS চক্র ✔ ⇒ নতুন চক্র (বিগ)", confidence: 99, logic: "BBS চক্র" };
        }
        // উইন্ডো ২: B S B | B S B (দ্বিতীয় B এর পর → BIG)
        if (w0==="BIG" && w1==="SMALL" && w2==="BIG" && w3==="BIG" && w4==="SMALL" && w5==="BIG") {
            return { pick: "BIG", pattern: "BBS চক্র ✔ ⇒ বিগ", confidence: 99, logic: "BBS চক্র" };
        }
        // উইন্ডো ৩: B B S | B B S (চক্রের শেষ S এর পর → SMALL)
        if (w0==="BIG" && w1==="BIG" && w2==="SMALL" && w3==="BIG" && w4==="BIG" && w5==="SMALL") {
            return { pick: "SMALL", pattern: "BBS চক্র ✔ ⇒ স্মল", confidence: 99, logic: "BBS চক্র" };
        }

        // ===== SSB চক্র (S S B | S S B | S S B ...) =====
        // উইন্ডো ১: B S S | B S S (নতুন চক্র শুরু → SMALL)
        if (w0==="BIG" && w1==="SMALL" && w2==="SMALL" && w3==="BIG" && w4==="SMALL" && w5==="SMALL") {
            return { pick: "SMALL", pattern: "SSB চক্র ✔ ⇒ নতুন চক্র (স্মল)", confidence: 99, logic: "SSB চক্র" };
        }
        // উইন্ডো ২: S B S | S B S (দ্বিতীয় S এর পর → SMALL)
        if (w0==="SMALL" && w1==="BIG" && w2==="SMALL" && w3==="SMALL" && w4==="BIG" && w5==="SMALL") {
            return { pick: "SMALL", pattern: "SSB চক্র ✔ ⇒ স্মল", confidence: 99, logic: "SSB চক্র" };
        }
        // উইন্ডো ৩: S S B | S S B (চক্রের শেষ B এর পর → BIG)
        if (w0==="SMALL" && w1==="SMALL" && w2==="BIG" && w3==="SMALL" && w4==="SMALL" && w5==="BIG") {
            return { pick: "BIG", pattern: "SSB চক্র ✔ ⇒ বিগ", confidence: 99, logic: "SSB চক্র" };
        }

        return null;
    }

    // ==========================================
    // 🔥 ফলো প্রাইওরিটি
    // ==========================================
    function getFollowPriority(types) {
        if (types.length < 2) return null;
        var lead = types[0];
        var count = 1;
        for (var i = 1; i < types.length; i++) {
            if (types[i] === lead) count++;
            else break;
        }
        if (count < 2) return null;
        var label = (lead === "BIG" ? "বিগ" : "স্মল");
        return {
            pick: lead,
            pattern: "টানা " + count + " " + label + " ⇒ " + label + " ফলো",
            confidence: count >= 3 ? 100 : 95,
            logic: "🔥 ফলো প্রাইওরিটি",
            followCount: count,
            followType: lead
        };
    }

    function getTripleStreakPick(types) {
        if (types.length < 3) return null;
        if (types[0] === "BIG" && types[1] === "BIG" && types[2] === "BIG") {
            return { pick: "BIG", pattern: "টানা ৩ বিগ ⇒ বিগ ফলো", confidence: 99, logic: "ট্রিপল ফলো" };
        }
        if (types[0] === "SMALL" && types[1] === "SMALL" && types[2] === "SMALL") {
            return { pick: "SMALL", pattern: "টানা ৩ স্মল ⇒ স্মল ফলো", confidence: 99, logic: "ট্রিপল ফলো" };
        }
        return null;
    }

    function matchChart(types, chart) {
        var maxLen = Math.min(types.length, chart.length);
        var matchLen = 0;
        for (var i = 0; i < maxLen; i++) {
            if (types[i] === chart[i]) matchLen++;
            else break;
        }
        return matchLen;
    }

    function getBestChartPrediction(types) {
        if (types.length < 4) return null;
        var best = null;
        for (var i = 0; i < CHARTS.length; i++) {
            var c = CHARTS[i];
            var m = matchChart(types, c.arr);
            if (m >= 4 && (!best || m > best.matchLen)) {
                best = { matchLen: m, chart: c };
            }
        }
        if (!best) return null;
        var nextIdx = best.matchLen;
        if (nextIdx >= best.chart.arr.length) return null;
        var nextPick = best.chart.arr[nextIdx];
        return {
            pick: nextPick,
            pattern: "চার্ট " + best.chart.name + " (" + best.matchLen + "/" + best.chart.arr.length + ") ⇒ " + (nextPick === "BIG" ? "বিগ" : "স্মল"),
            confidence: 90 + best.matchLen,
            logic: "চার্ট " + best.chart.name
        };
    }

    function updateChartHighlights(types) {
        for (var i = 0; i < CHARTS.length; i++) {
            var c = CHARTS[i];
            var m = matchChart(types, c.arr);
            var mEl = document.getElementById("siamChartMatch" + c.name);
            if (mEl) mEl.innerText = m + "/" + c.arr.length;
            var rowEl = document.getElementById("siamChartRow" + c.name);
            if (rowEl) {
                if (m >= 4) rowEl.classList.add("hit");
                else rowEl.classList.remove("hit");
            }
        }
    }

    // ==========================================
    // 💰 স্টেপ টাকার লাইভ আপডেট
    // ==========================================
    function updateMoneyView() {
        var baseInput = document.getElementById("siamCustomBetInput");
        var baseAmt = parseFloat(baseInput ? baseInput.value : "100");
        if (isNaN(baseAmt) || baseAmt <= 0) baseAmt = 100;
        var currentAmt = baseAmt * Math.pow(2, currentStep);
        var mEl = document.getElementById("siamMoneyView");
        if (mEl) mEl.innerText = "৳" + currentAmt.toFixed(0);
    }

    var betInputEl = document.getElementById("siamCustomBetInput");
    if (betInputEl) betInputEl.addEventListener("input", updateMoneyView);

    // ==========================================
    // 🔥 ডাবল মার্কেট প্যাটার্ন ইঞ্জিন
    // ==========================================
    function getDoubleMarketPattern(types) {
        var len = types.length;
        if (len < 4) return { pick: "NO TRADE", pattern: "", confidence: 0, matchLen: 0 };

        var t = types;

        if (len >= 8) {
            if (t[0]==="BIG" && t[1]==="BIG" && t[2]==="SMALL" && t[3]==="SMALL" &&
                t[4]==="BIG" && t[5]==="BIG" && t[6]==="SMALL" && t[7]==="SMALL") {
                return { pick: "BIG", pattern: "B,B→S,S→B,B→S,S ⇒ B (৮)", confidence: 99, matchLen: 8 };
            }
            if (t[0]==="SMALL" && t[1]==="SMALL" && t[2]==="BIG" && t[3]==="BIG" &&
                t[4]==="SMALL" && t[5]==="SMALL" && t[6]==="BIG" && t[7]==="BIG") {
                return { pick: "SMALL", pattern: "S,S→B,B→S,S→B,B ⇒ S (৮)", confidence: 99, matchLen: 8 };
            }
        }

        if (len >= 6) {
            if (t[0]==="BIG" && t[1]==="BIG" && t[2]==="SMALL" && t[3]==="SMALL" && t[4]==="BIG" && t[5]==="BIG") {
                return { pick: "SMALL", pattern: "B,B→S,S→B,B ⇒ S (৬)", confidence: 98, matchLen: 6 };
            }
            if (t[0]==="SMALL" && t[1]==="SMALL" && t[2]==="BIG" && t[3]==="BIG" && t[4]==="SMALL" && t[5]==="SMALL") {
                return { pick: "BIG", pattern: "S,S→B,B→S,S ⇒ B (৬)", confidence: 98, matchLen: 6 };
            }
        }

        if (t[0]==="SMALL" && t[1]==="SMALL" && t[2]==="BIG" && t[3]==="BIG") {
            return { pick: "SMALL", pattern: "S,S→B,B ⇒ S (৪)", confidence: 96, matchLen: 4 };
        }
        if (t[0]==="BIG" && t[1]==="BIG" && t[2]==="SMALL" && t[3]==="SMALL") {
            return { pick: "BIG", pattern: "B,B→S,S ⇒ B (৪)", confidence: 96, matchLen: 4 };
        }

        return { pick: "NO TRADE", pattern: "", confidence: 0, matchLen: 0 };
    }

    function updateDoubleHighlight(types) {
        var dp = getDoubleMarketPattern(types);
        var matchEl = document.getElementById("siamDoubleMatch");
        var patEl = document.getElementById("siamDoublePat");
        var rowEl = document.getElementById("siamDoubleRow");
        if (matchEl) matchEl.innerText = dp.matchLen + "/8";
        if (patEl) patEl.innerText = dp.pattern ? dp.pattern : "B,B→S,S / S,S→B,B";
        if (rowEl) { if (dp.matchLen >= 4) rowEl.classList.add("hit"); else rowEl.classList.remove("hit"); }
    }

    // ==========================================
    // 🔮 জিগজ্যাগ ইঞ্জিন
    // ==========================================
    function getZigzagPrediction(types) {
        if (types.length < 2) return { pick: "NO TRADE", pattern: "জিগজ্যাগ: ডেটা কম", confidence: 0 };
        var t0 = types[0], t1 = types[1];
        if (t0 === "SMALL" && t1 === "BIG") {
            return { pick: "BIG", pattern: "জিগজ্যাগ (S-B ⇒ B)", confidence: 100 };
        }
        if (t0 === "BIG" && t1 === "SMALL") {
            return { pick: "SMALL", pattern: "জিগজ্যাগ (B-S ⇒ S)", confidence: 100 };
        }
        return { pick: "NO TRADE", pattern: "জিগজ্যাগ: অপেক্ষা", confidence: 0 };
    }

    // ==========================================
    // 🧠 অ্যাডভান্সড লজিক ইঞ্জিন
    // নতুন প্রাধিকার ক্রম (v50):
    // -১. 🔁 BBS / SSB চক্র প্যাটার্ন ← নতুন & সর্বোচ্চ
    // ০. 🔥 ফলো প্রাইওরিটি
    // ১. ট্রিপল স্ট্রিক ফলো
    // ২. ৬টি চার্ট (A/B/C/D/E/F)
    // ৩. ডাবল মার্কেট প্যাটার্ন (রিভার্স)
    // ৪. জিগজ্যাগ
    // ৫. ডাবল ফলো (ব্যাকআপ)
    // ৬. মার্কেট ফ্লো
    // ==========================================
    function getAdvancedPrediction(history) {
        var types = history.map(function(n) { return n >= 5 ? "BIG" : "SMALL"; });
        var len = types.length;
        if (len < 2) return { pick: "NO TRADE", pattern: "ডেটা যথেষ্ট নয়", confidence: 0, logic: "মার্কেট ফ্লো" };

        // -১. 🔁 BBS / SSB চক্র — সর্বোচ্চ প্রাধান্য (নতুন)
        var cp = getCyclePatternPrediction(types);
        if (cp) return cp;

        // ০. 🔥 ফলো প্রাইওরিটি
        var fp = getFollowPriority(types);
        if (fp) return fp;

        // ১. ট্রিপল স্ট্রিক
        var triple = getTripleStreakPick(types);
        if (triple) return { pick: triple.pick, pattern: triple.pattern, confidence: triple.confidence, logic: triple.logic };

        // ২. ৬টি চার্ট
        var chartPred = getBestChartPrediction(types);
        if (chartPred) return chartPred;

        // ৩. ডাবল মার্কেট প্যাটার্ন
        var dp = getDoubleMarketPattern(types);
        if (dp.pick !== "NO TRADE") {
            return { pick: dp.pick, pattern: dp.pattern, confidence: dp.confidence, logic: "ডাবল মার্কেট" };
        }

        // ৪. জিগজ্যাগ
        var zz = getZigzagPrediction(types);
        if (zz.pick !== "NO TRADE") return { pick: zz.pick, pattern: zz.pattern, confidence: 100, logic: "জিগজ্যাগ" };

        // ৫. ডাবল ফলো
        if (types[0] === "BIG" && types[1] === "BIG") {
            return { pick: "BIG", pattern: "ডাবল বিগ ফলো (২ বিগ) ⇒ বিগ", confidence: 84, logic: "ডাবল ফলো" };
        }
        if (types[0] === "SMALL" && types[1] === "SMALL") {
            return { pick: "SMALL", pattern: "ডাবল স্মল ফলো (২ স্মল) ⇒ স্মল", confidence: 84, logic: "ডাবল ফলো" };
        }

        // ৬. মার্কেট ফ্লো
        if (types[0] === "BIG" && types[1] === "SMALL" && types[2] === "BIG") {
            return { pick: "SMALL", pattern: "জিগজ্যাগ রিভার্স", confidence: 90, logic: "মার্কেট ফ্লো" };
        }
        if (types[0] === "SMALL" && types[1] === "BIG" && types[2] === "SMALL") {
            return { pick: "BIG", pattern: "জিগজ্যাগ রিভার্স", confidence: 90, logic: "মার্কেট ফ্লো" };
        }

        if (types[0] === "BIG") return { pick: "BIG", pattern: "মার্কেট ফ্লো", confidence: 70, logic: "মার্কেট ফ্লো" };
        if (types[0] === "SMALL") return { pick: "SMALL", pattern: "মার্কেট ফ্লো", confidence: 70, logic: "মার্কেট ফ্লো" };

        return { pick: "NO TRADE", pattern: "কোনো ম্যাচ নেই", confidence: 0, logic: "মার্কেট ফ্লো" };
    }

    window.siamToggleEngine = function() {
        isEngineRunning = !isEngineRunning;
        var btn = document.getElementById('siamStartBtn');
        var details = document.getElementById('siamDetailStats');
        var statText = document.getElementById('siamStatText');

        if (isEngineRunning) {
            btn.innerText = "STOP_AI_ENGINE()";
            details.style.display = "block";
            statText.innerText = "চালু (সক্রিয়)";
            statText.style.color = "#00ffcc";
            triggerAuraScan(2000);

            winCount = 0; lossCount = 0; currentStep = 0;
            totalTrade = 0; maxWinStreak = 0; maxLossStreak = 0;
            currentWinStreak = 0; currentLossStreak = 0;
            lastPredictionResult = null;

            var ids = ["siamWinView","siamLossView","siamStepView","siamTotalTradeView","siamMaxWinView","siamMaxLossView"];
            ids.forEach(function(id){ var e=document.getElementById(id); if(e) e.innerText="0"; });
            var lg0 = document.getElementById("siamLogicView"); if (lg0) lg0.innerText = "মার্কেট ফ্লো";
            var pt0 = document.getElementById("siamPatternView"); if (pt0) pt0.innerText = "-";
            var fv0 = document.getElementById("siamFollowView"); if (fv0) fv0.innerText = "-";

            // 🔁 চক্র ইন্ডিকেটর রিসেট
            var cycRow0 = document.getElementById("siamCycleRow");
            if (cycRow0) { cycRow0.style.display = "none"; cycRow0.classList.remove("hit"); }
            var cycView0 = document.getElementById("siamCycleView");
            if (cycView0) cycView0.innerText = "-";

            updateMoneyView();
        } else {
            btn.innerText = "START_AI_ENGINE()";
            details.style.display = "none";
            statText.innerText = "বন্ধ";
            statText.style.color = "#ffaa00";
            var scanner = document.getElementById('siamMultiScanner');
            if (scanner) scanner.style.display = 'none';
        }
    };

    async function fetchApiData() {
        if (!isEngineRunning) return;
        try {
            var apiUrl = "https://draw.ar-lottery01.com/WinGo/WinGo_30S/GetHistoryIssuePage.json?pageNo=1&pageSize=50&t=" + Date.now();
            var res = await fetch(apiUrl, { cache: "no-store" });
            var json = await res.json();

            if (json && json.data && json.data.list && json.data.list.length > 0) {
                var list = json.data.list;
                var latestResult = list[0].number;
                var nextIss = (BigInt(list[0].issueNumber) + 1n).toString();

                if (activePeriod && activePeriod !== nextIss) {
                    var numVal = parseInt(latestResult);
                    var actualType = (numVal >= 5) ? "BIG" : "SMALL";

                    if (activePick === actualType) {
                        winCount++; currentStep = 0;
                        currentWinStreak++; currentLossStreak = 0;
                        if (currentWinStreak > maxWinStreak) maxWinStreak = currentWinStreak;
                        showAuraResultPopup("WIN");
                    } else {
                        lossCount++; currentStep++;
                        currentLossStreak++; currentWinStreak = 0;
                        if (currentLossStreak > maxLossStreak) maxLossStreak = currentLossStreak;
                        showAuraResultPopup("LOSS");
                    }

                    totalTrade = winCount + lossCount;
                    var wEl = document.getElementById("siamWinView"); if (wEl) wEl.innerText = winCount;
                    var lEl = document.getElementById("siamLossView"); if (lEl) lEl.innerText = lossCount;
                    var stEl = document.getElementById("siamStepView"); if (stEl) stEl.innerText = currentStep;
                    var ttEl = document.getElementById("siamTotalTradeView"); if (ttEl) ttEl.innerText = totalTrade;
                    var mwEl = document.getElementById("siamMaxWinView"); if (mwEl) mwEl.innerText = maxWinStreak;
                    var mlEl = document.getElementById("siamMaxLossView"); if (mlEl) mlEl.innerText = maxLossStreak;
                    updateMoneyView();
                }

                if (activePeriod !== nextIss) {
                    activePeriod = nextIss;
                    betExecutedForPeriod = null;

                    var numbers = list.slice(0, 20).map(function(item) { return parseInt(item.number); });
                    var types = numbers.map(function(n) { return n >= 5 ? "BIG" : "SMALL"; });

                    updateChartHighlights(types);
                    updateDoubleHighlight(types);

                    var resultObj = getAdvancedPrediction(numbers);
                    activePick = resultObj.pick;
                    lastPredictionResult = resultObj;

                    var ptEl = document.getElementById("siamPatternView"); if (ptEl) ptEl.innerText = resultObj.pattern;
                    var lgEl = document.getElementById("siamLogicView"); if (lgEl) lgEl.innerText = resultObj.logic || "মার্কেট ফ্লো";

                    // 🔥 ফলো ইন্ডিকেটর আপডেট
                    var fRow = document.getElementById("siamFollowRow");
                    var fView = document.getElementById("siamFollowView");
                    if (resultObj.followCount && resultObj.followCount >= 2) {
                        if (fView) fView.innerText = "টানা " + resultObj.followCount + " " + (resultObj.followType === "BIG" ? "বিগ" : "স্মল") + " ✔";
                        if (fRow) fRow.classList.add("active");
                    } else {
                        if (fView) fView.innerText = "কোনো স্ট্রিক নেই";
                        if (fRow) fRow.classList.remove("active");
                    }

                    // 🔁 চক্র ইন্ডিকেটর আপডেট (নতুন)
                    var cycRow = document.getElementById("siamCycleRow");
                    var cycView = document.getElementById("siamCycleView");
                    if (resultObj.logic === "BBS চক্র" || resultObj.logic === "SSB চক্র") {
                        if (cycView) cycView.innerText = resultObj.logic + " ✔";
                        if (cycRow) { cycRow.style.display = "flex"; cycRow.classList.add("hit"); }
                    } else {
                        if (cycRow) { cycRow.style.display = "none"; cycRow.classList.remove("hit"); }
                    }
                }
            }
        } catch (e) { console.warn("NX ইঞ্জিন ফেচ এরর:", e); }
    }

    function runEngineTicks() {
        if (!isEngineRunning) return;
        var now = new Date();
        var secLeft = 30 - (Math.floor(now.getTime() / 1000) % 30);
        var tmrEl = document.getElementById("siamTimerView");
        if (tmrEl) tmrEl.innerText = "00:" + (secLeft < 10 ? "0" : "") + secLeft;

        if (activePeriod) {
            var pEl = document.getElementById("siamPeriodView"); if (pEl) pEl.innerText = activePeriod;
            var sEl = document.getElementById("siamSignalView"); if (sEl) sEl.innerText = activePick;

            if (secLeft === 28 && betExecutedForPeriod !== activePeriod) {
                triggerAuraScan(1000);
            }

            if (secLeft === 27 && betExecutedForPeriod !== activePeriod) {
                if (activePick === "NO TRADE") {
                    betExecutedForPeriod = activePeriod;
                    console.log("⏸ ট্রেড নেই — লজিক মেলেনি");
                    return;
                }

                betExecutedForPeriod = activePeriod;

                var baseInput = document.getElementById("siamCustomBetInput");
                var baseAmt = parseFloat(baseInput ? baseInput.value : "100");
                var finalAmt = baseAmt * Math.pow(2, currentStep);
                var tText = activePick === "BIG" ? "Big" : "Small";

                var targetElements = document.querySelectorAll("div, button, span");
                targetElements.forEach(function(el) {
                    if (el.innerText && el.innerText.trim().toUpperCase() === tText.toUpperCase() && el.offsetHeight > 0) {
                        el.click();
                    }
                });

                setTimeout(function() {
                    document.querySelectorAll("input").forEach(function(inp) {
                        if (inp.type === "number" && inp.id !== "siamCustomBetInput") {
                            inp.value = finalAmt;
                            inp.dispatchEvent(new Event("input", { bubbles: true }));
                            inp.dispatchEvent(new Event("change", { bubbles: true }));
                        }
                    });
                    setTimeout(function() {
                        document.querySelectorAll("button, div").forEach(function(b) {
                            var txt = b.innerText ? b.innerText.toUpperCase() : "";
                            if (txt.includes("CONFIRM") || txt.includes("BUY") || txt.includes("TOTAL") || txt.includes("PRESSET")) {
                                b.click();
                            }
                        });
                    }, 250);
                }, 250);
            }
        }
    }

    setTimeout(updateMoneyView, 100);

    setInterval(fetchApiData, 1000);
    setInterval(runEngineTicks, 1000);
})();