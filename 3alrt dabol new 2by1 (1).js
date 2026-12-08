// ==UserScript==
// @name         𝗡𝗫 𝗫𝗛𝗔𝗪𝗢𝗡 – AUTO TRADEX (2nd Group Logic)
// @namespace    http://tampermonkey.net/
// @version      2.0.0
// @description  NX XHAWON | Dabol + 2by1 + 3-Zigzag + Market Flow (Group 2)
// @author       𝗡𝗫 𝗫𝗛𝗔𝗪𝗢𝗡
// @match        *://*/*
// @grant        none
// ==/UserScript==

(function() {
    ['nxUltimateWrapper', 'nxFloatBadge', 'nxScannerOverlay', 'nxMultiScanner', 'nxResultPopup', 'nxExternalScript'].forEach(function(id) {
        var el = document.getElementById(id);
        if (el) el.remove();
    });

    var style = document.createElement('style');
    style.innerHTML = `
        @keyframes auraUltraGlow {
            0%   { border-color: #00ffcc; box-shadow: 0 0 18px rgba(0,255,204,0.7), inset 0 0 8px rgba(0,255,204,0.3); }
            50%  { border-color: #ffaa00; box-shadow: 0 0 18px rgba(255,170,0,0.7), inset 0 0 8px rgba(255,170,0,0.3); }
            100% { border-color: #00ffcc; box-shadow: 0 0 18px rgba(0,255,204,0.7), inset 0 0 8px rgba(0,255,204,0.3); }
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
        @keyframes balancePulse {
            0%, 100% { text-shadow: 0 0 8px #ffaa00, 0 0 16px #ffaa00; }
            50%      { text-shadow: 0 0 14px #ffaa00, 0 0 26px #ffaa00, 0 0 36px #ff3366; }
        }
        #nxResultPopup {
            position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); z-index: 2147483647;
            font-family: 'Orbitron', monospace; font-size: 30px; font-weight: 900; text-align: center;
            pointer-events: none; display: none; text-shadow: 0 0 24px currentColor, 0 0 48px currentColor;
        }
        #nxMultiScanner {
            position: fixed; inset: 0; z-index: 2147483645; pointer-events: none; display: none; overflow: hidden;
            background: radial-gradient(circle at center, rgba(5, 10, 15, 0.08), rgba(0,0,0,0.45));
        }
        .nx-scan-line { position: absolute; pointer-events: none; }
        .nx-scan-v { width: 100%; height: 2px; background: linear-gradient(90deg, transparent, #00ffcc, #ffaa00, transparent); box-shadow: 0 0 14px #00ffcc, 0 0 22px #ffaa00; }
        .nx-scan-h { height: 100%; width: 2px; background: linear-gradient(180deg, transparent, #00ffcc, #ffaa00, transparent); box-shadow: 0 0 14px #00ffcc, 0 0 22px #ffaa00; }
        .scan-down  { animation: scanVAnim 0.6s linear infinite; }
        .scan-up    { animation: scanVAnim 0.6s linear infinite; animation-direction: reverse; animation-delay: 0.1s; }
        .scan-right { animation: scanHAnim 0.6s linear infinite; animation-delay: 0.2s; }
        .scan-left  { animation: scanHAnim 0.6s linear infinite; animation-direction: reverse; animation-delay: 0.3s; }
        #nxUltimateWrapper {
            position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
            z-index: 2147483646; display: flex; align-items: flex-start; gap: 3px;
            font-family: 'Rajdhani', 'Orbitron', sans-serif;
        }
        #nxMainPanel {
            width: 195px; background: rgba(5, 10, 15, 0.95) !important;
            border: 1.5px solid #00ffcc; border-radius: 10px; padding: 4px; text-align: center; color: #fff;
            animation: auraUltraGlow 4s infinite; position: relative; overflow: hidden; box-sizing: border-box;
            box-shadow: 0 8px 20px rgba(0,0,0,0.5);
        }
        .nx-header {
            background: rgba(0, 0, 0, 0.25) !important; border: 1px solid #ffaa00; color: #ffaa00;
            font-size: 7px; font-weight: 900; padding: 2px 4px; border-radius: 6px; margin-bottom: 3px;
            display: flex; justify-content: space-between; align-items: center; cursor: grab;
            font-family: 'Orbitron', monospace;
        }
        .nx-sub-title {
            background: rgba(0, 0, 0, 0.25); border: 1px solid #00ffcc; color: #00ffcc;
            font-size: 6px; font-weight: 800; padding: 1px; border-radius: 4px; margin-bottom: 3px;
            font-family: 'Orbitron', monospace; letter-spacing: 0.5px;
        }
        .nx-start-btn {
            width: 100%; background: linear-gradient(90deg, #ff3366, #cc0033); color: #fff; border: none;
            padding: 4px; border-radius: 5px; font-weight: 900; font-size: 7px; cursor: pointer;
            letter-spacing: 0.8px; font-family: 'Orbitron', monospace; box-shadow: 0 0 10px rgba(255,51,102,0.7);
        }
        #nxSideHideBtn {
            background: linear-gradient(135deg, #00ffcc, #ffaa00); border: 1.5px solid #00ffcc; color: #000;
            font-family: 'Orbitron', monospace; font-size: 6px; font-weight: 900; padding: 6px 3px;
            border-radius: 7px; cursor: pointer; writing-mode: vertical-rl; text-orientation: mixed;
        }
        #nxFloatBadge {
            position: fixed; top: 8px; left: 50%; z-index: 2147483647;
            background: rgba(10, 15, 22, 0.9); border: 1.5px solid #00ffcc; border-radius: 8px;
            padding: 4px 10px; color: #00ffcc; font-family: 'Orbitron', monospace; font-size: 7px;
            font-weight: 900; cursor: pointer; display: none; text-align: center; animation: auraBadgePulse 2s infinite;
        }
        .nx-info-row { display:flex; justify-content:space-between; align-items:center; background:rgba(0,0,0,0.2); padding:2px 5px; border-radius:5px; border:1px solid #00ffcc; margin-bottom:3px; }
        .nx-info-row span:first-child { font-size:6px; color:#00ffcc; font-weight:700; font-family:Orbitron,monospace; }
        .nx-info-row input { width:44px; background:rgba(0,0,0,0.4); border:1px solid #00ffcc; color:#00ffcc; text-align:center; border-radius:3px; padding:1px; font-weight:700; font-family:Orbitron,monospace; font-size:7px; }
        .nx-stat-line { display:flex; justify-content:space-between; font-size:6px; margin-bottom:1px; align-items:center; }
        .nx-stat-line span:first-child { color:#00ffcc; font-weight:700; font-family:Orbitron,monospace; }

        .nx-money-box {
            display:flex; justify-content:space-between; align-items:center;
            background: rgba(0,255,204,0.12); border: 1.2px solid #00ffcc;
            padding: 2px 5px; border-radius: 5px; margin: 3px 0;
            box-shadow: 0 0 8px rgba(0,255,204,0.4);
        }
        .nx-money-box .label { font-size: 7px; color: #ffaa00; font-weight: 900; font-family: Orbitron, monospace; }
        #nxMoneyView { color: #00ffcc; font-weight: 900; font-size: 11px; font-family: Orbitron, monospace; text-shadow: 0 0 8px #00ffcc; }

        .nx-balance-box {
            display:flex; justify-content:space-between; align-items:center;
            background: rgba(255,170,0,0.15); border: 1.4px solid #ffaa00;
            padding: 3px 5px; border-radius: 5px; margin: 3px 0;
            box-shadow: 0 0 12px rgba(255,170,0,0.6);
        }
        .nx-balance-box .label { font-size: 7px; color: #ffaa00; font-weight: 900; font-family: Orbitron, monospace; }
        #nxBalanceView {
            color: #fff; font-weight: 900; font-size: 12px;
            font-family: Orbitron, monospace;
            animation: balancePulse 2.4s infinite;
        }

        .nx-step-box {
            display:flex; justify-content:space-between; align-items:center;
            background: rgba(255,51,102,0.15); border: 1.2px solid #ff3366;
            padding: 2px 5px; border-radius: 5px; margin: 3px 0;
            box-shadow: 0 0 8px rgba(255,51,102,0.4);
        }
        .nx-step-box .label { font-size: 8px; color: #ffaa00; font-weight: 900; font-family: Orbitron, monospace; }
        #nxStepView { color: #ff3366; font-weight: 900; font-size: 12px; font-family: Orbitron, monospace; text-shadow: 0 0 10px #ff3366; }

        .nx-max-box { display:flex; justify-content:space-between; align-items:center; padding: 1px 3px; margin-bottom: 1px; }
        .nx-max-box .label { font-size: 7px; font-weight: 800; font-family: Orbitron, monospace; }
        #nxMaxWinView { color: #00ffcc; font-weight: 900; font-size: 10px; font-family: Orbitron, monospace; text-shadow: 0 0 8px #00ffcc; }
        #nxMaxLossView { color: #ff3366; font-weight: 900; font-size: 10px; font-family: Orbitron, monospace; text-shadow: 0 0 8px #ff3366; }

        .nx-series-row {
            display: flex; justify-content: space-between; align-items: center;
            background: rgba(0, 200, 255, 0.12); border: 1.2px solid #00ccff;
            padding: 1px 4px; border-radius: 4px; margin: 1px 0;
            font-family: 'Orbitron', monospace; font-size: 5.5px;
        }
        .nx-series-row .lbl { color: #00ccff; font-weight: 900; font-size: 5.5px; }
        .nx-series-row .val { color: #ffaa00; font-weight: 900; font-size: 5.5px; letter-spacing: 0.2px; }
        .nx-series-row.active { box-shadow: 0 0 12px rgba(0, 200, 255, 0.9); background: rgba(0, 200, 255, 0.25); border-color: #ffaa00; }
    `;
    document.head.appendChild(style);

    var multiScanner = document.createElement('div');
    multiScanner.id = 'nxMultiScanner';
    multiScanner.innerHTML = `
        <div class="nx-scan-line nx-scan-v scan-down"></div>
        <div class="nx-scan-line nx-scan-v scan-up" style="bottom:0; top:auto;"></div>
        <div class="nx-scan-line nx-scan-h scan-right"></div>
        <div class="nx-scan-line nx-scan-h scan-left" style="right:0; left:auto;"></div>
    `;
    document.body.appendChild(multiScanner);

    var popupDiv = document.createElement('div');
    popupDiv.id = 'nxResultPopup';
    document.body.appendChild(popupDiv);

    var floatBadge = document.createElement('div');
    floatBadge.id = 'nxFloatBadge';
    floatBadge.onclick = function() { window.nxRestorePanel(); };
    floatBadge.innerText = "👑 𝗡𝗫 𝗫𝗛𝗔𝗪𝗢𝗡 👑";
    document.body.appendChild(floatBadge);

    var wrapper = document.createElement('div');
    wrapper.id = 'nxUltimateWrapper';
    wrapper.innerHTML = `
        <div id="nxMainPanel">
            <div class="nx-header" id="nxDragHeader">
                <span>👑 𝗡𝗫 𝗫𝗛𝗔𝗪𝗢𝗡 👑</span>
                <span style="cursor:pointer; font-weight:900;" onclick="document.getElementById('nxUltimateWrapper').remove();document.getElementById('nxFloatBadge').remove();document.getElementById('nxMultiScanner').remove();document.getElementById('nxResultPopup').remove();">✕</span>
            </div>
            <div class="nx-sub-title">🤖 NX AI স্মার্ট ইঞ্জিন v2 🤖</div>
            <div style="border:1px solid #ffaa00; color:#ffaa00; font-family:'Orbitron',monospace; font-size:6.5px; font-weight:800; padding:2px; border-radius:5px; margin-bottom:3px; background:rgba(0,0,0,0.2);">🔥 WINGO 30 সেকেন্ড 🔥</div>
            <div class="nx-info-row">
                <span>বেস অ্যামাউন্ট:</span>
                <input type="number" id="nxCustomBetInput" value="100">
            </div>
            <div class="nx-info-row">
                <span>শুরুর ব্যালেন্স:</span>
                <input type="number" id="nxBalanceInput" value="1000">
            </div>
            <button id="nxStartBtn" class="nx-start-btn" onclick="window.nxToggleEngine()">START_AI_ENGINE()</button>

            <div id="nxDetailStats" style="display:none; margin-top:3px; font-size:6px; text-align:left; background:rgba(0,0,0,0.3); padding:3px; border-radius:5px; border:1px dashed #00ffcc; color:#fff; line-height:1.3;">
                
                <div class="nx-balance-box">
                    <span class="label">💵 মার্কেট:</span>
                    <span id="nxBalanceView">৳0</span>
                </div>

                <div class="nx-stat-line"><span>পিরিয়ড:</span><span id="nxPeriodView" style="color:#ffaa00; font-weight:bold;">...</span></div>
                <div class="nx-stat-line"><span>ক্লক:</span><span id="nxTimerView" style="color:#00ffcc; font-weight:bold;">00:30</span></div>
                <div class="nx-stat-line"><span>লজিক:</span><span id="nxLogicView" style="color:#ff00ff; font-weight:bold;">মার্কেট ফ্লো</span></div>
                <div class="nx-stat-line"><span>প্যাটার্ন:</span><span id="nxPatternView" style="color:#00ffcc; font-weight:bold; text-align:right;">-</span></div>
                <div class="nx-stat-line"><span>AI সিগন্যাল:</span><span id="nxSignalView" style="color:#ffaa00; font-weight:bold;">অপেক্ষা</span></div>

                <!-- 🔥 সিরিজ স্ট্যাটাস -->
                <div class="nx-series-row" id="nxSeriesRow">
                    <span class="lbl">📡 সিরিজ:</span>
                    <span class="val" id="nxSeriesView">NONE</span>
                </div>
                <div class="nx-series-row" id="nxSeriesStepRow">
                    <span class="lbl">🔢 ধাপ:</span>
                    <span class="val" id="nxSeriesStepView">0</span>
                </div>

                <div class="nx-money-box">
                    <span class="label">💰 স্টেপ টাকা:</span>
                    <span id="nxMoneyView">৳100</span>
                </div>

                <div class="nx-step-box">
                    <span class="label">📊 মার্টিংগেল:</span>
                    <span id="nxStepView">0</span>
                </div>

                <div style="border-top:1px dashed #00ffcc; margin-top:2px; padding-top:2px;">
                    <div class="nx-stat-line"><span>ট্রেড:</span><span id="nxTotalTradeView" style="color:#ffaa00; font-weight:bold;">0</span></div>
                    <div class="nx-stat-line"><span>জয়:</span><span id="nxWinView" style="color:#00ffcc; font-weight:bold;">0</span></div>
                    <div class="nx-stat-line"><span>হার:</span><span id="nxLossView" style="color:#ff3366; font-weight:bold;">0</span></div>

                    <div class="nx-max-box">
                        <span class="label" style="color:#00ffcc;">🏆 সর্বোচ্চ জয়:</span>
                        <span id="nxMaxWinView">0</span>
                    </div>
                    <div class="nx-max-box">
                        <span class="label" style="color:#ff3366;">⚠️ সর্বোচ্চ হার:</span>
                        <span id="nxMaxLossView">0</span>
                    </div>
                </div>
                <div style="margin-top:2px; text-align:center; background:rgba(0,0,0,0.3); padding:2px; border-radius:4px; border:1px solid #ffaa00; font-size:6px;">অবস্থা: <span id="nxStatText" style="color:#ffaa00; font-weight:bold;">বন্ধ</span></div>
            </div>
        </div>
        <button id="nxSideHideBtn" onclick="window.nxHidePanel()">লুকান</button>
    `;
    document.body.appendChild(wrapper);

    var wrapperEl = document.getElementById('nxUltimateWrapper');
    var fBadge = document.getElementById('nxFloatBadge');
    var header = document.getElementById('nxDragHeader');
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

    window.nxHidePanel = function() { wrapperEl.style.display = 'none'; fBadge.style.display = 'block'; };
    window.nxRestorePanel = function() { fBadge.style.display = 'none'; wrapperEl.style.display = 'flex'; };

    function triggerAuraScan(duration) {
        var scanner = document.getElementById('nxMultiScanner');
        if (!scanner) return;
        scanner.style.display = 'block';
        setTimeout(function() { scanner.style.display = 'none'; }, duration || 2000);
    }

    function showAuraResultPopup(type) {
        var popup = document.getElementById('nxResultPopup');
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

    // 💵 ব্যালেন্স ট্র্যাকিং
    var initialBalance = 1000;
    var balanceDelta = 0;
    var lastBetAmount = 0;

    // 🧠 ২য় গ্রুপের সিরিজ স্টেট
    var g2_dbState = "NONE";
    var g2_dbCount = 0;

    // ==========================================
    // 🧠 ২য় গ্রুপের লজিক (Dabol + 2by1 + 3-Zigzag + Market Flow)
    // ==========================================
    function getAdvancedPrediction(history) {
        var types = history.map(function(n) { return n >= 5 ? "BIG" : "SMALL"; });
        if (types.length < 5) return { pick: "NO TRADE", pattern: "ডেটা যথেষ্ট নয়", logic: "মার্কেট ফ্লো" };

        var t0 = types[0], t1 = types[1], t2 = types[2], t3 = types[3], t4 = types[4];

        // 🔹 ধাপ ১: সিরিজ চলছে কিনা
        if (g2_dbState !== "NONE") {
            if (g2_dbState === "DB_BIG_START") {
                g2_dbCount++;
                if (g2_dbCount === 2) return { pick: "BIG",   pattern: "DABOL MARKET (2/4)", logic: "ডাবল" };
                if (g2_dbCount === 3) return { pick: "SMALL", pattern: "DABOL MARKET (3/4)", logic: "ডাবল" };
                if (g2_dbCount === 4) return { pick: "SMALL", pattern: "DABOL MARKET (4/4)", logic: "ডাবল" };
                if (g2_dbCount > 4) { g2_dbState = "NONE"; g2_dbCount = 0; }
            } else if (g2_dbState === "DB_SMALL_START") {
                g2_dbCount++;
                if (g2_dbCount === 2) return { pick: "SMALL", pattern: "DABOL MARKET (2/4)", logic: "ডাবল" };
                if (g2_dbCount === 3) return { pick: "BIG",   pattern: "DABOL MARKET (3/4)", logic: "ডাবল" };
                if (g2_dbCount === 4) return { pick: "BIG",   pattern: "DABOL MARKET (4/4)", logic: "ডাবল" };
                if (g2_dbCount > 4) { g2_dbState = "NONE"; g2_dbCount = 0; }
            } else if (g2_dbState === "21_SMALL_START") {
                g2_dbCount++;
                if (g2_dbCount === 2) return { pick: "SMALL", pattern: "2 BY 1 MARKET (2/3)", logic: "২ বাই ১" };
                if (g2_dbCount === 3) return { pick: "BIG",   pattern: "2 BY 1 MARKET (3/3)", logic: "২ বাই ১" };
                if (g2_dbCount > 3) { g2_dbState = "NONE"; g2_dbCount = 0; }
            } else if (g2_dbState === "21_BIG_START") {
                g2_dbCount++;
                if (g2_dbCount === 2) return { pick: "BIG",   pattern: "2 BY 1 MARKET (2/3)", logic: "২ বাই ১" };
                if (g2_dbCount === 3) return { pick: "SMALL", pattern: "2 BY 1 MARKET (3/3)", logic: "২ বাই ১" };
                if (g2_dbCount > 3) { g2_dbState = "NONE"; g2_dbCount = 0; }
            }
            return { pick: "NO TRADE", pattern: "SERIES RUNNING", logic: "সিরিজ চলছে" };
        }

        // 🔹 ধাপ ২: নতুন সিরিজ ট্রিগার (DABOL আগে, তারপর 2by1)
        if (t4 === "SMALL" && t3 === "BIG" && t2 === "BIG" && t1 === "SMALL" && t0 === "SMALL") {
            g2_dbState = "DB_BIG_START"; g2_dbCount = 1;
            return { pick: "BIG", pattern: "DABOL MARKET (1/4)", logic: "ডাবল" };
        }
        if (t4 === "BIG" && t3 === "SMALL" && t2 === "SMALL" && t1 === "BIG" && t0 === "BIG") {
            g2_dbState = "DB_SMALL_START"; g2_dbCount = 1;
            return { pick: "SMALL", pattern: "DABOL MARKET (1/4)", logic: "ডাবল" };
        }
        if (t3 === "BIG" && t2 === "SMALL" && t1 === "BIG" && t0 === "BIG") {
            g2_dbState = "21_SMALL_START"; g2_dbCount = 1;
            return { pick: "SMALL", pattern: "2 BY 1 MARKET (1/3)", logic: "২ বাই ১" };
        }
        if (t3 === "SMALL" && t2 === "BIG" && t1 === "SMALL" && t0 === "SMALL") {
            g2_dbState = "21_BIG_START"; g2_dbCount = 1;
            return { pick: "BIG", pattern: "2 BY 1 MARKET (1/3)", logic: "২ বাই ১" };
        }

        // 🔹 ধাপ ৩: মার্কেট ফ্লো (Zigzag Broken)
        if (t0 === t1) {
            return { pick: t0, pattern: "MARKET FLOW (ZIGZAG BROKEN)", logic: "মার্কেট ফ্লো" };
        }

        // 🔹 ধাপ ৪: ৩-জিগজ্যাগ রিভার্স
        if (t0 !== t1 && t1 !== t2) {
            return { pick: (t0 === "SMALL" ? "BIG" : "SMALL"), pattern: "3-ZIGZAG (REVERSE)", logic: "জিগজ্যাগ" };
        }

        // 🔹 ধাপ ৫: ডিফল্ট মার্কেট ফ্লো
        return { pick: t0, pattern: "MARKET FLOW", logic: "মার্কেট ফ্লো" };
    }

    // ==========================================
    // 📡 সিরিজ স্ট্যাটাস UI আপডেট
    // ==========================================
    function updateSeriesUI() {
        var sv = document.getElementById("nxSeriesView");
        var ss = document.getElementById("nxSeriesStepView");
        var row = document.getElementById("nxSeriesRow");

        if (!sv || !ss) return;

        if (g2_dbState === "NONE") {
            sv.innerText = "NONE";
            ss.innerText = "0";
            if (row) row.classList.remove("active");
        } else {
            var label = "";
            if (g2_dbState === "DB_BIG_START") label = "DABOL (BIG)";
            else if (g2_dbState === "DB_SMALL_START") label = "DABOL (SMALL)";
            else if (g2_dbState === "21_SMALL_START") label = "2by1 (→SMALL)";
            else if (g2_dbState === "21_BIG_START") label = "2by1 (→BIG)";
            sv.innerText = label;
            ss.innerText = g2_dbCount;
            if (row) row.classList.add("active");
        }
    }

    // ==========================================
    // 💰 স্টেপ টাকার লাইভ আপডেট
    // ==========================================
    function updateMoneyView() {
        var baseInput = document.getElementById("nxCustomBetInput");
        var baseAmt = parseFloat(baseInput ? baseInput.value : "100");
        if (isNaN(baseAmt) || baseAmt <= 0) baseAmt = 100;
        var currentAmt = baseAmt * Math.pow(2, currentStep);
        var mEl = document.getElementById("nxMoneyView");
        if (mEl) mEl.innerText = "৳" + currentAmt.toFixed(0);
    }

    var betInputEl = document.getElementById("nxCustomBetInput");
    if (betInputEl) betInputEl.addEventListener("input", updateMoneyView);

    // ==========================================
    // 💵 মার্কেট ব্যালেন্স — রিড ও ডিসপ্লে
    // ==========================================
    function readMarketBalance() {
        try {
            var balSelectors = [
                '.wallet-balance', '.user-balance', '.balance-amount',
                '.header-balance', '.account-balance', '.total-balance',
                '[class*="balance"]', '[class*="wallet"]',
                '[class*="Balance"]', '[class*="Wallet"]'
            ];
            for (var i = 0; i < balSelectors.length; i++) {
                var els = document.querySelectorAll(balSelectors[i]);
                for (var j = 0; j < els.length; j++) {
                    var txt = (els[j].innerText || els[j].textContent || '').trim();
                    if (!txt || txt.length > 60) continue;
                    var match = txt.match(/([\d,]+(?:\.\d+)?)/);
                    if (match) {
                        var val = parseFloat(match[1].replace(/,/g, ''));
                        if (val > 0 && val < 100000000) return val;
                    }
                }
            }
        } catch (e) { /* ignore */ }
        return null;
    }

    function updateBalanceView() {
        var el = document.getElementById('nxBalanceView');
        if (!el) return;
        var total = initialBalance + balanceDelta;
        var formatted = (Math.abs(total % 1) < 0.001) ? total.toFixed(0) : total.toFixed(2);
        el.innerText = "৳" + formatted;
        if (balanceDelta > 0) el.style.color = "#00ffcc";
        else if (balanceDelta < 0) el.style.color = "#ff3366";
        else el.style.color = "#ffffff";
    }

    window.nxReadBalance = function() {
        var v = readMarketBalance();
        if (v !== null) {
            var inp = document.getElementById('nxBalanceInput');
            if (inp) inp.value = v.toFixed(0);
            initialBalance = v;
            balanceDelta = 0;
            updateBalanceView();
            console.log("✅ মার্কেট থেকে ব্যালেন্স পাওয়া গেছে: ৳" + v);
        } else {
            console.warn("⚠️ মার্কেট ব্যালেন্স খুঁজে পাওয়া যায়নি। ম্যানুয়ালি ইনপুট দিন।");
        }
    };

    window.nxToggleEngine = function() {
        isEngineRunning = !isEngineRunning;
        var btn = document.getElementById('nxStartBtn');
        var details = document.getElementById('nxDetailStats');
        var statText = document.getElementById('nxStatText');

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

            // 🧠 সিরিজ স্টেট রিসেট
            g2_dbState = "NONE";
            g2_dbCount = 0;
            updateSeriesUI();

            // 💵 ব্যালেন্স ইনিশিয়ালাইজ
            var autoBal = readMarketBalance();
            var balInput = document.getElementById('nxBalanceInput');
            if (autoBal !== null) {
                initialBalance = autoBal;
                if (balInput) balInput.value = autoBal.toFixed(0);
            } else {
                initialBalance = parseFloat(balInput ? balInput.value : "1000");
                if (isNaN(initialBalance) || initialBalance <= 0) initialBalance = 1000;
            }
            balanceDelta = 0;
            lastBetAmount = 0;
            updateBalanceView();

            var ids = ["nxWinView","nxLossView","nxStepView","nxTotalTradeView","nxMaxWinView","nxMaxLossView"];
            ids.forEach(function(id){ var e=document.getElementById(id); if(e) e.innerText="0"; });
            var lg0 = document.getElementById("nxLogicView"); if (lg0) lg0.innerText = "মার্কেট ফ্লো";
            var pt0 = document.getElementById("nxPatternView"); if (pt0) pt0.innerText = "-";

            updateMoneyView();
        } else {
            btn.innerText = "START_AI_ENGINE()";
            details.style.display = "none";
            statText.innerText = "বন্ধ";
            statText.style.color = "#ffaa00";
            var scanner = document.getElementById('nxMultiScanner');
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

                    if (lastBetAmount > 0) {
                        if (activePick === actualType) {
                            winCount++; currentStep = 0;
                            currentWinStreak++; currentLossStreak = 0;
                            if (currentWinStreak > maxWinStreak) maxWinStreak = currentWinStreak;
                            balanceDelta += lastBetAmount;
                            showAuraResultPopup("WIN");
                        } else {
                            lossCount++; currentStep++;
                            currentLossStreak++; currentWinStreak = 0;
                            if (currentLossStreak > maxLossStreak) maxLossStreak = currentLossStreak;
                            balanceDelta -= lastBetAmount;
                            showAuraResultPopup("LOSS");

                            // ⚠️ ২য় গ্রুপের নিয়ম: লস = পুরো সিরিজ বাতিল
                            if (g2_dbState !== "NONE") {
                                g2_dbState = "NONE";
                                g2_dbCount = 0;
                            }
                        }
                        totalTrade = winCount + lossCount;
                        var wEl = document.getElementById("nxWinView"); if (wEl) wEl.innerText = winCount;
                        var lEl = document.getElementById("nxLossView"); if (lEl) lEl.innerText = lossCount;
                        var stEl = document.getElementById("nxStepView"); if (stEl) stEl.innerText = currentStep;
                        var ttEl = document.getElementById("nxTotalTradeView"); if (ttEl) ttEl.innerText = totalTrade;
                        var mwEl = document.getElementById("nxMaxWinView"); if (mwEl) mwEl.innerText = maxWinStreak;
                        var mlEl = document.getElementById("nxMaxLossView"); if (mlEl) mlEl.innerText = maxLossStreak;
                        updateMoneyView();
                        updateBalanceView();
                    }
                    lastBetAmount = 0;
                }

                if (activePeriod !== nextIss) {
                    activePeriod = nextIss;
                    betExecutedForPeriod = null;

                    var numbers = list.slice(0, 20).map(function(item) { return parseInt(item.number); });

                    var resultObj = getAdvancedPrediction(numbers);
                    activePick = resultObj.pick;
                    lastPredictionResult = resultObj;

                    var ptEl = document.getElementById("nxPatternView"); if (ptEl) ptEl.innerText = resultObj.pattern;
                    var lgEl = document.getElementById("nxLogicView"); if (lgEl) lgEl.innerText = resultObj.logic || "মার্কেট ফ্লো";

                    // 📡 সিরিজ UI আপডেট
                    updateSeriesUI();
                }
            }
        } catch (e) { console.warn("NX ইঞ্জিন ফেচ এরর:", e); }
    }

    function runEngineTicks() {
        if (!isEngineRunning) return;
        var now = new Date();
        var secLeft = 30 - (Math.floor(now.getTime() / 1000) % 30);
        var tmrEl = document.getElementById("nxTimerView");
        if (tmrEl) tmrEl.innerText = "00:" + (secLeft < 10 ? "0" : "") + secLeft;

        if (activePeriod) {
            var pEl = document.getElementById("nxPeriodView"); if (pEl) pEl.innerText = activePeriod;
            var sEl = document.getElementById("nxSignalView"); if (sEl) sEl.innerText = activePick;

            if (secLeft === 28 && betExecutedForPeriod !== activePeriod) {
                triggerAuraScan(1000);
            }

            if (secLeft === 27 && betExecutedForPeriod !== activePeriod) {
                if (activePick === "NO TRADE") {
                    betExecutedForPeriod = activePeriod;
                    console.log("⏸ ট্রেড নেই — সিরিজ চলছে বা লজিক মেলেনি");
                    return;
                }

                betExecutedForPeriod = activePeriod;

                var baseInput = document.getElementById("nxCustomBetInput");
                var baseAmt = parseFloat(baseInput ? baseInput.value : "100");
                if (isNaN(baseAmt) || baseAmt <= 0) baseAmt = 100;
                var finalAmt = baseAmt * Math.pow(2, currentStep);
                lastBetAmount = finalAmt;
                var tText = activePick === "BIG" ? "Big" : "Small";

                var targetElements = document.querySelectorAll("div, button, span");
                targetElements.forEach(function(el) {
                    if (el.innerText && el.innerText.trim().toUpperCase() === tText.toUpperCase() && el.offsetHeight > 0) {
                        el.click();
                    }
                });

                setTimeout(function() {
                    document.querySelectorAll("input").forEach(function(inp) {
                        if (inp.type === "number" && inp.id !== "nxCustomBetInput" && inp.id !== "nxBalanceInput") {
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