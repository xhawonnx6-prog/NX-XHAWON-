// ==UserScript==
// @name         𝗡𝗫 𝗫𝗛𝗔𝗪𝗢𝗡 – WINGO 30S (মার্কেট ফ্লো + জিগজ্যাগ AI + BBS/SSB/BSSS/SBBB চক্র v51)
// @namespace    http://tampermonkey.net/
// @version      51.0.0
// @description  মার্কেট ফ্লো + ৬টি চার্ট + ফলো + জিগজ্যাগ + BBS/SSB/BSSS/SBBB চক্র প্যাটার্ন + অটো ট্রেড + লাইভ ব্যালেন্স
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
        @keyframes balancePulse {
            0%, 100% { text-shadow: 0 0 8px #ffaa00, 0 0 16px #ffaa00; }
            50%      { text-shadow: 0 0 14px #ffaa00, 0 0 26px #ffaa00, 0 0 36px #ff3366; }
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

        /* 💵 লাইভ মার্কেট ব্যালেন্স বক্স (নতুন) */
        .siam-balance-box {
            display:flex; justify-content:space-between; align-items:center;
            background: rgba(255,170,0,0.15); border: 1.4px solid #ffaa00;
            padding: 3px 5px; border-radius: 5px; margin: 3px 0;
            box-shadow: 0 0 12px rgba(255,170,0,0.6);
        }
        .siam-balance-box .label { font-size: 7px; color: #ffaa00; font-weight: 900; font-family: Orbitron, monospace; }
        #siamBalanceView {
            color: #fff; font-weight: 900; font-size: 12px;
            font-family: Orbitron, monospace;
            animation: balancePulse 2.4s infinite;
        }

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

        /* 🔁 চক্র ইন্ডিকেটর (BBS / SSB) */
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

        /* 🆕 নতুন প্যাটার্ন (BSSS / SBBB) */
        .siam-newpat-mini {
            display: flex; justify-content: space-between; align-items: center;
            background: rgba(0, 200, 255, 0.12); border: 1.2px solid #00ccff;
            padding: 1px 4px; border-radius: 4px; margin: 1px 0;
            font-family: 'Orbitron', monospace; font-size: 5.5px;
        }
        .siam-newpat-mini .lbl { color: #00ccff; font-weight: 900; font-size: 5.5px; }
        .siam-newpat-mini .pat { color: #ffaa00; font-weight: 900; font-size: 5px; letter-spacing: 0.2px; }
        .siam-newpat-mini .match { color: #00ffcc; font-weight: 900; font-size: 5.5px; }
        .siam-newpat-mini.hit { box-shadow: 0 0 12px rgba(0, 200, 255, 0.9); background: rgba(0, 200, 255, 0.25); border-color: #ffaa00; }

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
            <div class="siam-sub-title">🤖 NX AI স্মার্ট ইঞ্জিন v51 🤖</div>
            <div style="border:1px solid #ffaa00; color:#ffaa00; font-family:'Orbitron',monospace; font-size:6.5px; font-weight:800; padding:2px; border-radius:5px; margin-bottom:3px; background:rgba(0,0,0,0.2);">🔥 WINGO 30 সেকেন্ড 🔥</div>
            <div class="siam-info-row">
                <span>বেস অ্যামাউন্ট:</span>
                <input type="number" id="siamCustomBetInput" value="100">
            </div>
            <div class="siam-info-row">
                <span>শুরুর ব্যালেন্স:</span>
                <input type="number" id="siamBalanceInput" value="1000">
            </div>
            <button id="siamStartBtn" class="siam-start-btn" onclick="window.siamToggleEngine()">START_AI_ENGINE()</button>

            <div id="siamDetailStats" style="display:none; margin-top:3px; font-size:6px; text-align:left; background:rgba(0,0,0,0.3); padding:3px; border-radius:5px; border:1px dashed #00ffcc; color:#fff; line-height:1.3;">

                <!-- 💵 লাইভ মার্কেট ব্যালেন্স (নতুন) -->
                <div class="siam-balance-box">
                    <span class="label">💵 মার্কেট:</span>
                    <span id="siamBalanceView">৳0</span>
                </div>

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

                <!-- 🔁 BBS / SSB চক্র ইন্ডিকেটর -->
                <div class="siam-cycle-mini" id="siamCycleRow" style="display:none;">
                    <span class="lbl">🔁 চক্র:</span>
                    <span class="val" id="siamCycleView">-</span>
                </div>

                <!-- 🆕 নতুন প্যাটার্ন BSSS / SBBB (নতুন) -->
                <div class="siam-newpat-mini" id="siamBsssRow">
                    <span class="lbl">P1:</span>
                    <span class="pat">BSSSBSSBBSSB</span>
                    <span class="match" id="siamBsssMatch">0/11</span>
                </div>
                <div class="siam-newpat-mini" id="siamSbbbRow">
                    <span class="lbl">P2:</span>
                    <span class="pat">SBBBSBBSSBBS</span>
                    <span class="match" id="siamSbbbMatch">0/11</span>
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

    // 💵 ব্যালেন্স ট্র্যাকিং (নতুন)
    var initialBalance = 1000;
    var balanceDelta = 0;
    var lastBetAmount = 0;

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
    // 🆕 নতুন প্যাটার্ন (BSSS / SBBB)
    // বাস্তবে সময়ক্রম (পুরনো → নতুন):
    //   BSSSBSSBBSSB  (B S S S B S S B B S S B)
    //   SBBBSBBSSBBS  (S B B B S B B S S B B S)
    // ==========================================
    var PATTERN_BSSS = ["B","S","S","S","B","S","S","B","B","S","S","B"];
    var PATTERN_SBBB = ["S","B","B","B","S","B","B","S","S","B","B","S"];

    // types[0] = নতুন, তাই time-order বানানোর জন্য reverse করি
    function getNewPatternMatch(types) {
        var result = { bsssMatch: 0, sbbbMatch: 0 };
        if (types.length < 4) return result;
        var timeOrder = types.slice().reverse();
        var len = timeOrder.length;

        // BSSS প্রিফিক্স ম্যাচিং
        for (var k = Math.min(len, PATTERN_BSSS.length - 1); k >= 4; k--) {
            var ok = true;
            for (var i = 0; i < k; i++) {
                if (timeOrder[len - k + i] !== PATTERN_BSSS[i]) { ok = false; break; }
            }
            if (ok) { result.bsssMatch = k; break; }
        }

        // SBBB প্রিফিক্স ম্যাচিং
        for (var k2 = Math.min(len, PATTERN_SBBB.length - 1); k2 >= 4; k2--) {
            var ok2 = true;
            for (var j = 0; j < k2; j++) {
                if (timeOrder[len - k2 + j] !== PATTERN_SBBB[j]) { ok2 = false; break; }
            }
            if (ok2) { result.sbbbMatch = k2; break; }
        }

        return result;
    }

    function getNewPatternPrediction(types) {
        var m = getNewPatternMatch(types);

        // ১১/১১ → ১০০% কনফিডেন্স
        // ১০/১১ → ৯৬%
        // ৯/১১  → ৯০%  (এর কম হলে ট্রেড হবে না)
        if (m.bsssMatch >= 9) {
            var predB = PATTERN_BSSS[m.bsssMatch];
            var confB = (m.bsssMatch === 11) ? 100 : (m.bsssMatch === 10 ? 96 : 90);
            return {
                pick: predB === "B" ? "BIG" : "SMALL",
                pattern: "BSSS প্যাট (" + m.bsssMatch + "/11) ⇒ " + (predB === "B" ? "বিগ" : "স্মল"),
                confidence: confB,
                logic: "BSSS প্যাটার্ন",
                patternName: "BSSS",
                matchLen: m.bsssMatch
            };
        }
        if (m.sbbbMatch >= 9) {
            var predS = PATTERN_SBBB[m.sbbbMatch];
            var confS = (m.sbbbMatch === 11) ? 100 : (m.sbbbMatch === 10 ? 96 : 90);
            return {
                pick: predS === "B" ? "BIG" : "SMALL",
                pattern: "SBBB প্যাট (" + m.sbbbMatch + "/11) ⇒ " + (predS === "B" ? "বিগ" : "স্মল"),
                confidence: confS,
                logic: "SBBB প্যাটার্ন",
                patternName: "SBBB",
                matchLen: m.sbbbMatch
            };
        }
        return null;
    }

    function updateNewPatternUI(types) {
        var m = getNewPatternMatch(types);
        var el1 = document.getElementById("siamBsssMatch");
        var el2 = document.getElementById("siamSbbbMatch");
        var row1 = document.getElementById("siamBsssRow");
        var row2 = document.getElementById("siamSbbbRow");

        if (el1) el1.innerText = m.bsssMatch + "/11";
        if (el2) el2.innerText = m.sbbbMatch + "/11";

        if (row1) {
            if (m.bsssMatch >= 9) row1.classList.add("hit");
            else row1.classList.remove("hit");
        }
        if (row2) {
            if (m.sbbbMatch >= 9) row2.classList.add("hit");
            else row2.classList.remove("hit");
        }
    }

    // ==========================================
    // 🔁 BBS / SSB চক্র প্যাটার্ন
    // ==========================================
    function getCyclePatternPrediction(types) {
        if (types.length < 6) return null;
        var w0 = types[0], w1 = types[1], w2 = types[2];
        var w3 = types[3], w4 = types[4], w5 = types[5];

        if (w0==="SMALL" && w1==="BIG" && w2==="BIG" && w3==="SMALL" && w4==="BIG" && w5==="BIG") {
            return { pick: "BIG", pattern: "BBS চক্র ✔ ⇒ নতুন চক্র (বিগ)", confidence: 99, logic: "BBS চক্র" };
        }
        if (w0==="BIG" && w1==="SMALL" && w2==="BIG" && w3==="BIG" && w4==="SMALL" && w5==="BIG") {
            return { pick: "BIG", pattern: "BBS চক্র ✔ ⇒ বিগ", confidence: 99, logic: "BBS চক্র" };
        }
        if (w0==="BIG" && w1==="BIG" && w2==="SMALL" && w3==="BIG" && w4==="BIG" && w5==="SMALL") {
            return { pick: "SMALL", pattern: "BBS চক্র ✔ ⇒ স্মল", confidence: 99, logic: "BBS চক্র" };
        }

        if (w0==="BIG" && w1==="SMALL" && w2==="SMALL" && w3==="BIG" && w4==="SMALL" && w5==="SMALL") {
            return { pick: "SMALL", pattern: "SSB চক্র ✔ ⇒ নতুন চক্র (স্মল)", confidence: 99, logic: "SSB চক্র" };
        }
        if (w0==="SMALL" && w1==="BIG" && w2==="SMALL" && w3==="SMALL" && w4==="BIG" && w5==="SMALL") {
            return { pick: "SMALL", pattern: "SSB চক্র ✔ ⇒ স্মল", confidence: 99, logic: "SSB চক্র" };
        }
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
    // 💵 মার্কেট ব্যালেন্স — রিড ও ডিসপ্লে (নতুন)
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
        var el = document.getElementById('siamBalanceView');
        if (!el) return;
        var total = initialBalance + balanceDelta;
        var formatted = (Math.abs(total % 1) < 0.001) ? total.toFixed(0) : total.toFixed(2);
        el.innerText = "৳" + formatted;
        if (balanceDelta > 0) el.style.color = "#00ffcc";
        else if (balanceDelta < 0) el.style.color = "#ff3366";
        else el.style.color = "#ffffff";
    }

    window.siamReadBalance = function() {
        var v = readMarketBalance();
        if (v !== null) {
            var inp = document.getElementById('siamBalanceInput');
            if (inp) inp.value = v.toFixed(0);
            initialBalance = v;
            balanceDelta = 0;
            updateBalanceView();
            console.log("✅ মার্কেট থেকে ব্যালেন্স পাওয়া গেছে: ৳" + v);
        } else {
            console.warn("⚠️ মার্কেট ব্যালেন্স খুঁজে পাওয়া যায়নি। ম্যানুয়ালি ইনপুট দিন।");
        }
    };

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
    // 🧠 অ্যাডভান্সড লজিক ইঞ্জিন — নতুন প্রাধিকার ক্রম (v51):
    //  ০. 🆕 BSSS / SBBB প্যাটার্ন (match >= 9) — সর্বোচ্চ
    // ১. 🔁 BBS / SSB চক্র
    // ২. 🔥 ফলো প্রাইওরিটি
    // ৩. ট্রিপল স্ট্রিক ফলো
    // ৪. ৬টি চার্ট
    // ৫. ডাবল মার্কেট প্যাটার্ন
    // ৬. জিগজ্যাগ
    // ৭. ডাবল ফলো
    // ৮. মার্কেট ফ্লো
    // ==========================================
    function getAdvancedPrediction(history) {
        var types = history.map(function(n) { return n >= 5 ? "BIG" : "SMALL"; });
        var len = types.length;
        if (len < 2) return { pick: "NO TRADE", pattern: "ডেটা যথেষ্ট নয়", confidence: 0, logic: "মার্কেট ফ্লো" };

        // ০. 🆕 BSSS / SBBB প্যাটার্ন — সর্বোচ্চ প্রাধান্য
        var np = getNewPatternPrediction(types);
        if (np) return np;

        // ১. 🔁 BBS / SSB চক্র
        var cp = getCyclePatternPrediction(types);
        if (cp) return cp;

        // ২. 🔥 ফলো প্রাইওরিটি
        var fp = getFollowPriority(types);
        if (fp) return fp;

        // ৩. ট্রিপল স্ট্রিক
        var triple = getTripleStreakPick(types);
        if (triple) return { pick: triple.pick, pattern: triple.pattern, confidence: triple.confidence, logic: triple.logic };

        // ৪. ৬টি চার্ট
        var chartPred = getBestChartPrediction(types);
        if (chartPred) return chartPred;

        // ৫. ডাবল মার্কেট প্যাটার্ন
        var dp = getDoubleMarketPattern(types);
        if (dp.pick !== "NO TRADE") {
            return { pick: dp.pick, pattern: dp.pattern, confidence: dp.confidence, logic: "ডাবল মার্কেট" };
        }

        // ৬. জিগজ্যাগ
        var zz = getZigzagPrediction(types);
        if (zz.pick !== "NO TRADE") return { pick: zz.pick, pattern: zz.pattern, confidence: 100, logic: "জিগজ্যাগ" };

        // ৭. ডাবল ফলো
        if (types[0] === "BIG" && types[1] === "BIG") {
            return { pick: "BIG", pattern: "ডাবল বিগ ফলো (২ বিগ) ⇒ বিগ", confidence: 84, logic: "ডাবল ফলো" };
        }
        if (types[0] === "SMALL" && types[1] === "SMALL") {
            return { pick: "SMALL", pattern: "ডাবল স্মল ফলো (২ স্মল) ⇒ স্মল", confidence: 84, logic: "ডাবল ফলো" };
        }

        // ৮. মার্কেট ফ্লো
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

            // 💵 ব্যালেন্স ইনিশিয়ালাইজ
            var autoBal = readMarketBalance();
            var balInput = document.getElementById('siamBalanceInput');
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

            var ids = ["siamWinView","siamLossView","siamStepView","siamTotalTradeView","siamMaxWinView","siamMaxLossView"];
            ids.forEach(function(id){ var e=document.getElementById(id); if(e) e.innerText="0"; });
            var lg0 = document.getElementById("siamLogicView"); if (lg0) lg0.innerText = "মার্কেট ফ্লো";
            var pt0 = document.getElementById("siamPatternView"); if (pt0) pt0.innerText = "-";
            var fv0 = document.getElementById("siamFollowView"); if (fv0) fv0.innerText = "-";

            var cycRow0 = document.getElementById("siamCycleRow");
            if (cycRow0) { cycRow0.style.display = "none"; cycRow0.classList.remove("hit"); }
            var cycView0 = document.getElementById("siamCycleView");
            if (cycView0) cycView0.innerText = "-";

            // 🆕 নতুন প্যাটার্ন UI রিসেট
            var b1 = document.getElementById("siamBsssMatch"); if (b1) b1.innerText = "0/11";
            var b2 = document.getElementById("siamSbbbMatch"); if (b2) b2.innerText = "0/11";
            var r1 = document.getElementById("siamBsssRow"); if (r1) r1.classList.remove("hit");
            var r2 = document.getElementById("siamSbbbRow"); if (r2) r2.classList.remove("hit");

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

                    // ✅ শুধুমাত্র তখনই স্ট্যাট/ব্যালেন্স আপডেট হবে যখন সত্যিই বাজি বসানো হয়েছিল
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
                        }
                        totalTrade = winCount + lossCount;
                        var wEl = document.getElementById("siamWinView"); if (wEl) wEl.innerText = winCount;
                        var lEl = document.getElementById("siamLossView"); if (lEl) lEl.innerText = lossCount;
                        var stEl = document.getElementById("siamStepView"); if (stEl) stEl.innerText = currentStep;
                        var ttEl = document.getElementById("siamTotalTradeView"); if (ttEl) ttEl.innerText = totalTrade;
                        var mwEl = document.getElementById("siamMaxWinView"); if (mwEl) mwEl.innerText = maxWinStreak;
                        var mlEl = document.getElementById("siamMaxLossView"); if (mlEl) mlEl.innerText = maxLossStreak;
                        updateMoneyView();
                        updateBalanceView();
                    }
                    lastBetAmount = 0;
                }

                if (activePeriod !== nextIss) {
                    activePeriod = nextIss;
                    betExecutedForPeriod = null;

                    var numbers = list.slice(0, 20).map(function(item) { return parseInt(item.number); });
                    var types = numbers.map(function(n) { return n >= 5 ? "BIG" : "SMALL"; });

                    updateChartHighlights(types);
                    updateDoubleHighlight(types);
                    updateNewPatternUI(types);   // 🆕 নতুন প্যাটার্ন UI আপডেট

                    var resultObj = getAdvancedPrediction(numbers);
                    activePick = resultObj.pick;
                    lastPredictionResult = resultObj;

                    var ptEl = document.getElementById("siamPatternView"); if (ptEl) ptEl.innerText = resultObj.pattern;
                    var lgEl = document.getElementById("siamLogicView"); if (lgEl) lgEl.innerText = resultObj.logic || "মার্কেট ফ্লো";

                    // 🔥 ফলো ইন্ডিকেটর
                    var fRow = document.getElementById("siamFollowRow");
                    var fView = document.getElementById("siamFollowView");
                    if (resultObj.followCount && resultObj.followCount >= 2) {
                        if (fView) fView.innerText = "টানা " + resultObj.followCount + " " + (resultObj.followType === "BIG" ? "বিগ" : "স্মল") + " ✔";
                        if (fRow) fRow.classList.add("active");
                    } else {
                        if (fView) fView.innerText = "কোনো স্ট্রিক নেই";
                        if (fRow) fRow.classList.remove("active");
                    }

                    // 🔁 চক্র ইন্ডিকেটর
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
                if (isNaN(baseAmt) || baseAmt <= 0) baseAmt = 100;
                var finalAmt = baseAmt * Math.pow(2, currentStep);
                lastBetAmount = finalAmt;   // 💵 বাজির পরিমাণ সংরক্ষণ
                var tText = activePick === "BIG" ? "Big" : "Small";

                var targetElements = document.querySelectorAll("div, button, span");
                targetElements.forEach(function(el) {
                    if (el.innerText && el.innerText.trim().toUpperCase() === tText.toUpperCase() && el.offsetHeight > 0) {
                        el.click();
                    }
                });

                setTimeout(function() {
                    document.querySelectorAll("input").forEach(function(inp) {
                        if (inp.type === "number" && inp.id !== "siamCustomBetInput" && inp.id !== "siamBalanceInput") {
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