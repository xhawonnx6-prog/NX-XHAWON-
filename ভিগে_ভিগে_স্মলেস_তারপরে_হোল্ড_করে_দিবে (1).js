// ==UserScript==
// @name         𝗡𝗫 𝗫𝗛𝗔𝗪𝗢𝗡 – WINGO 30S (WAIT + SURE SHOT v78)
// @namespace    http://tampermonkey.net/
// @version      78.0.0
// @description  Follow + Smart Wait (max 2 periods) + 10-Tech Live Analysis + Sure Shot
// @author       𝗡𝗫 𝗫𝗛𝗔𝗪𝗢𝗡
// @match        *://*/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    ['siamUltimateWrapper','siamFloatBadge','siamMultiScanner','siamResultPopup'].forEach(function(id){
        var el = document.getElementById(id); if (el) el.remove();
    });

    // ==========================================
    // STYLE
    // ==========================================
    var style = document.createElement('style');
    style.innerHTML = `
        @keyframes auraGlow {
            0%,100% { border-color:#00ffcc; box-shadow:0 0 8px rgba(0,255,204,0.5); }
            50%     { border-color:#ffaa00; box-shadow:0 0 8px rgba(255,170,0,0.5); }
        }
        @keyframes popupZoom {
            0%   { transform:translate(-50%,-50%) scale(0.3); opacity:0; }
            50%  { transform:translate(-50%,-50%) scale(1.1); opacity:1; }
            100% { transform:translate(-50%,-50%) scale(1); opacity:0; }
        }
        @keyframes scanV { 0%{top:-5%} 100%{top:105%} }

        #siamResultPopup {
            position:fixed; top:50%; left:50%; transform:translate(-50%,-50%);
            z-index:2147483647; font-family:'Orbitron',monospace;
            font-size:38px; font-weight:900; text-align:center;
            pointer-events:none; display:none; text-shadow:0 0 18px currentColor;
        }
        #siamMultiScanner { position:fixed; inset:0; z-index:2147483645; pointer-events:none; display:none; }
        .siam-scan-line { position:absolute; pointer-events:none; }
        .siam-scan-v { width:100%; height:2px;
            background:linear-gradient(90deg,transparent,#00ffcc,#ffaa00,transparent);
            box-shadow:0 0 8px #00ffcc; animation:scanV 0.6s linear infinite; }

        #siamUltimateWrapper {
            position:fixed; top:6px; left:50%; transform:translateX(-50%);
            z-index:2147483646; font-family:'Rajdhani','Orbitron',sans-serif;
            width: 126px;
        }

        #siamHideTouchBtn {
            position:absolute; top:-9px; right:-9px;
            width:26px; height:26px; border-radius:50%;
            background:linear-gradient(135deg,#00ffcc,#ffaa00);
            border:2px solid #fff; color:#000; font-size:16px; font-weight:900;
            cursor:pointer; z-index:20; display:flex; align-items:center; justify-content:center;
            box-shadow:0 0 10px rgba(0,255,204,0.9); padding:0; line-height:1;
        }
        #siamHideTouchBtn:active { transform:scale(0.85); }

        #siamMainPanel {
            width:100%; background:rgba(5,10,15,0.97) !important;
            border:1.5px solid #00ffcc; border-radius:8px;
            padding:2px; text-align:center; color:#fff;
            animation:auraGlow 4s infinite; box-sizing:border-box; line-height:1.0;
        }

        .siam-header {
            background:rgba(0,0,0,0.5); border:1px solid #ffaa00; color:#ffaa00;
            font-size:9px; font-weight:900; padding:1px 2px; border-radius:4px;
            margin-bottom:1px; display:flex; justify-content:space-between;
            align-items:center; font-family:'Orbitron',monospace;
        }

        .siam-sub-title {
            background:rgba(0,0,0,0.4); border:1px solid #00ffcc; color:#00ffcc;
            font-size:8px; font-weight:800; padding:1px; border-radius:4px;
            margin-bottom:1px; font-family:'Orbitron',monospace;
        }

        .siam-info-row {
            display:flex; justify-content:space-between; align-items:center;
            background:rgba(0,0,0,0.3); padding:1px 2px; border-radius:4px;
            border:1px solid #00ffcc; margin-bottom:1px;
        }
        .siam-info-row span:first-child { font-size:11px; color:#00ffcc; font-weight:800; }
        .siam-info-row input {
            width:36px; background:rgba(0,0,0,0.5); border:1px solid #00ffcc;
            color:#00ffcc; text-align:center; border-radius:3px;
            padding:0px; font-size:13px; font-weight:900; height:15px;
        }

        .siam-start-btn {
            width:100%; background:linear-gradient(90deg,#ff3366,#cc0033);
            color:#fff; border:none; padding:2px; border-radius:4px;
            font-weight:900; font-size:12px; cursor:pointer;
            font-family:'Orbitron',monospace; margin-top:1px;
            box-shadow: 0 0 6px rgba(255,51,102,0.6);
        }

        #siamDetailStats {
            margin-top:1px; font-size:10px; text-align:left;
            background:rgba(0,0,0,0.5); padding:1px; border-radius:5px;
            border:1px dashed #00ffcc; color:#fff; line-height:1.0;
        }

        .siam-balance-box, .siam-step-box, .siam-money-box,
        .siam-conf-box, .siam-radar-box, .siam-trend-box, .siam-mode-box,
        .siam-live-box, .siam-tech-box, .siam-backup-box, .siam-wait-box {
            display:flex; justify-content:space-between; align-items:center;
            padding:0px 2px; border-radius:3px; margin:1px 0; height:14px;
        }
        .siam-balance-box { background:rgba(255,170,0,0.15); border:1px solid #ffaa00; }
        .siam-balance-box .label { font-size:10px; color:#ffaa00; font-weight:900; }
        .siam-radar-box { background:rgba(255,255,255,0.08); border:1px solid #00ffcc; }
        .siam-radar-box .label { font-size:10px; color:#00ffcc; font-weight:900; }
        .siam-trend-box { background:rgba(255,0,255,0.10); border:1px solid #ff00ff; }
        .siam-trend-box .label { font-size:10px; color:#ff00ff; font-weight:900; }
        .siam-conf-box { background:rgba(0,255,136,0.1); border:1px solid #00ff88; }
        .siam-conf-box .label { font-size:10px; color:#00ff88; font-weight:900; }
        .siam-money-box { background:rgba(0,255,204,0.12); border:1px solid #00ffcc; }
        .siam-money-box .label { font-size:10px; color:#ffaa00; font-weight:900; }
        .siam-step-box { background:rgba(255,255,0,0.10); border:1px solid #ffff00; }
        .siam-step-box .label { font-size:10px; color:#ffaa00; font-weight:900; }
        .siam-mode-box { background:rgba(0,150,255,0.10); border:1px solid #0096ff; }
        .siam-mode-box .label { font-size:10px; color:#0096ff; font-weight:900; }
        .siam-live-box { background:rgba(255,100,0,0.10); border:1px solid #ff6400; }
        .siam-live-box .label { font-size:10px; color:#ff6400; font-weight:900; }
        .siam-tech-box { background:rgba(0,255,255,0.08); border:1px solid #00ffff; flex-direction:column; height:auto; padding:1px 2px; }
        .siam-tech-box .label { font-size:9px; color:#00ffff; font-weight:900; width:100%; text-align:left; }
        #siamTechView { font-size:9px !important; color:#ffffff; text-align:left; width:100%; line-height:1.1; }
        .siam-backup-box { background:rgba(100,255,100,0.08); border:1px solid #64ff64; }
        .siam-backup-box .label { font-size:10px; color:#64ff64; font-weight:900; }
        .siam-wait-box { background:rgba(255,200,0,0.10); border:1px solid #ffc800; }
        .siam-wait-box .label { font-size:10px; color:#ffc800; font-weight:900; }

        .siam-stat-line {
            display:flex; justify-content:space-between; align-items:center;
            font-size:10px; margin-bottom:0px; line-height:1.0; height:13px;
        }
        .siam-stat-line span:first-child { color:#00ffcc; font-weight:800; flex-shrink:0; margin-right:2px; }

        #siamMainPanel span[id] { font-size:12px !important; font-weight:900 !important; text-shadow:0 0 2px currentColor; }
        #siamMainPanel #siamBalanceView { font-size:13px !important; }
        #siamMainPanel #siamStepView { color:#ffff00 !important; font-size:12px !important; text-shadow:0 0 3px #ffff00; }
        #siamMainPanel #siamModeView { font-size:10px !important; }

        .siam-hist-30 {
            background:rgba(0,0,0,0.4); border:1px solid #ff00ff;
            padding:1px; border-radius:4px; margin:1px 0;
        }
        .siam-hist-30 .lbl { font-size:9px; color:#ff00ff; font-weight:900; margin-bottom:0px; text-align:left; }

        #siamHist30View {
            display:flex; flex-wrap:nowrap; gap:1px;
            justify-content:flex-start; align-items:center;
            height: 13px; overflow:hidden;
        }
        #siamHist30View .num-box { font-size: 11px; font-weight: bold; flex-shrink: 0; }

        .siam-max-box {
            display:flex; justify-content:space-between; padding:0 2px;
            margin-top:0px; font-size:10px; height:14px; align-items:center;
        }
        .siam-max-box .label { font-weight:800; }

        #siamFloatBadge {
            position:fixed; top:5px; left:50%; transform:translateX(-50%);
            z-index:2147483647; background:rgba(10,15,22,0.95);
            border:1px solid #00ffcc; border-radius:4px;
            padding:3px 8px; color:#00ffcc; font-size:11px;
            font-weight:900; cursor:pointer; display:none; text-align:center;
            box-shadow: 0 0 8px rgba(0,255,204,0.5);
        }
    `;
    document.head.appendChild(style);

    // ==========================================
    // SCANNER + POPUP + BADGE
    // ==========================================
    var scanner = document.createElement('div');
    scanner.id = 'siamMultiScanner';
    scanner.innerHTML = '<div class="siam-scan-line siam-scan-v scan-down"></div><div class="siam-scan-line siam-scan-v" style="bottom:0;top:auto;animation-direction:reverse;animation-delay:0.1s;"></div>';
    document.body.appendChild(scanner);

    var popup = document.createElement('div');
    popup.id = 'siamResultPopup';
    document.body.appendChild(popup);

    var badge = document.createElement('div');
    badge.id = 'siamFloatBadge';
    badge.onclick = function(){ window.siamRestorePanel(); };
    badge.innerText = "👑 NX XHAWON 👑";
    document.body.appendChild(badge);

    // ==========================================
    // MAIN PANEL
    // ==========================================
    var wrapper = document.createElement('div');
    wrapper.id = 'siamUltimateWrapper';
    wrapper.innerHTML = `
        <div id="siamMainPanel">
            <div class="siam-header" id="siamDragHeader">
                <span>👑 NX v78 👑</span>
                <span style="cursor:pointer;font-weight:900;font-size:12px;" onclick="document.getElementById('siamUltimateWrapper').remove();document.getElementById('siamFloatBadge').remove();document.getElementById('siamMultiScanner').remove();document.getElementById('siamResultPopup').remove();">✕</span>
            </div>
            <div class="siam-sub-title">🔥 WAIT + SURE SHOT · v78 🔥</div>

            <div class="siam-info-row"><span>বেস:</span><input type="number" id="siamCustomBetInput" value="5"></div>
            <div class="siam-info-row"><span>ব্যালেন্স:</span><input type="number" id="siamBalanceInput" value="1000"></div>

            <button id="siamStartBtn" class="siam-start-btn" onclick="window.siamToggleEngine()">START</button>

            <div id="siamDetailStats" style="display:none;">
                <div class="siam-balance-box"><span class="label">💵 ব্যালেন্স:</span><span id="siamBalanceView">৳0</span></div>
                <div class="siam-radar-box"><span class="label">🎯 রাডার:</span><span id="siamRadarView">নিরাপদ</span></div>
                <div class="siam-trend-box"><span class="label">🧭 মোড:</span><span id="siamTrendModeView" style="color:#ffff00;">ফলো</span></div>
                <div class="siam-mode-box"><span class="label">⚙️ প্যাটার্ন:</span><span id="siamModeView" style="color:#0096ff;">-</span></div>
                <div class="siam-live-box"><span class="label">📡 লাইভ:</span><span id="siamLiveView" style="color:#ff6400;">ফলো মোড</span></div>
                <div class="siam-backup-box"><span class="label">💾 ব্যাকআপ:</span><span id="siamBackupView" style="color:#64ff64;">0 / 0</span></div>
                <div class="siam-wait-box"><span class="label">⏳ অপেক্ষা:</span><span id="siamWaitView" style="color:#ffc800;">0 / 2</span></div>

                <div class="siam-stat-line"><span>পিরিয়ড:</span><span id="siamPeriodView" style="color:#ffaa00;">...</span></div>
                <div class="siam-stat-line"><span>ক্লক:</span><span id="siamTimerView" style="color:#00ffcc;">00:30</span></div>
                <div class="siam-stat-line"><span>সিগন্যাল:</span><span id="siamSignalView" style="color:#ffaa00;">অপেক্ষা</span></div>
                <div class="siam-stat-line"><span>কারণ:</span><span id="siamPatternView" style="color:#00ffcc;text-align:right; max-width:68px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">-</span></div>

                <div class="siam-conf-box"><span class="label">🎯 কনফি:</span><span id="siamConfidenceView" style="color:#ffaa00;">0%</span></div>

                <div class="siam-tech-box">
                    <div class="label">🔬 টেকনোলজি (১০টি):</div>
                    <div id="siamTechView">অপেক্ষা...</div>
                </div>

                <div class="siam-hist-30">
                    <div class="lbl">📊 লাইভ ১০:</div>
                    <div id="siamHist30View"></div>
                </div>

                <div class="siam-money-box"><span class="label">💰 বাজি:</span><span id="siamMoneyView">৳5</span></div>
                <div class="siam-step-box"><span class="label">📊 ধাপ:</span><span id="siamStepView">0 (x1)</span></div>

                <div style="border-top:1px dashed #00ffcc;margin-top:1px;padding-top:1px;">
                    <div class="siam-stat-line"><span>ট্রেড:</span><span><span id="siamTotalTradeView" style="color:#ffaa00;">0</span></span></div>
                    <div class="siam-stat-line"><span>জয়/হার:</span><span><span id="siamWinView" style="color:#00ffcc;">0</span> / <span id="siamLossView" style="color:#ff3366;">0</span></span></div>
                    <div class="siam-max-box"><span class="label" style="color:#00ffcc;">সর্বোচ্চ জয়:</span><span id="siamMaxWinView" style="color:#00ffcc;">0</span></div>
                    <div class="siam-max-box"><span class="label" style="color:#ff3366;">সর্বোচ্চ হার:</span><span id="siamMaxLossView" style="color:#ff3366;">0</span></div>
                </div>
                <div style="margin-top:1px;text-align:center;background:rgba(0,0,0,0.5);padding:1px;border-radius:4px;border:1px solid #ffaa00;font-size:9px;">অবস্থা: <span id="siamStatText" style="color:#ffaa00;font-weight:900;">বন্ধ</span></div>
            </div>
        </div>
        <button id="siamHideTouchBtn" title="লুকান" onclick="event.stopPropagation(); window.siamHidePanel();">▾</button>
    `;
    document.body.appendChild(wrapper);

    // ==========================================
    // STATE
    // ==========================================
    var isEngineRunning = false;
    var activePeriod = null;
    var activePick = "NO TRADE";
    var betExecutedForPeriod = null;
    var winCount = 0, lossCount = 0, currentStep = 0;
    var totalTrade = 0, maxWinStreak = 0, maxLossStreak = 0;
    var currentWinStreak = 0, currentLossStreak = 0;
    var maxStepReached = 0;
    var initialBalance = 1000, balanceDelta = 0, lastBetAmount = 0;
    var liveMarketBalance = null;

    var marketHistory = [];
    var lastActualType = null;
    var followMode = "FOLLOW";
    var lossStreakForRecovery = 0;
    var lastAnalysis = null;

    // ★★★ WAIT সিস্টেম ★★★
    var waitPeriods = 0;              // কত পিরিয়ড অপেক্ষা করছে
    var MAX_WAIT_PERIODS = 2;         // সর্বোচ্চ ২ পিরিয়ড অপেক্ষা (তারপর বাধ্য হয়ে ট্রেড)

    // ব্যাকআপ/রেকর্ডিং
    var tradeRecording = [];
    var marketRecording = [];
    var logicPerformance = {};
    var patternDatabase = [];
    var totalTradesRecorded = 0;

    // ==========================================
    // DRAG
    // ==========================================
    var wrapperEl = document.getElementById('siamUltimateWrapper');
    var fBadge = document.getElementById('siamFloatBadge');
    var header = document.getElementById('siamDragHeader');
    var isDragging = false, startX, startY, initialX, initialY;
    header.onmousedown = header.ontouchstart = function(e){
        if (e.target && e.target.innerText === '✕') return;
        isDragging = true;
        var cx = e.touches ? e.touches[0].clientX : e.clientX;
        var cy = e.touches ? e.touches[0].clientY : e.clientY;
        startX = cx; startY = cy;
        initialX = wrapperEl.offsetLeft; initialY = wrapperEl.offsetTop;
        e.preventDefault();
    };
    document.onmousemove = document.ontouchmove = function(e){
        if (!isDragging) return;
        var cx = e.touches ? e.touches[0].clientX : e.clientX;
        var cy = e.touches ? e.touches[0].clientY : e.clientY;
        requestAnimationFrame(function(){
            wrapperEl.style.left = (initialX + (cx - startX)) + 'px';
            wrapperEl.style.top  = (initialY + (cy - startY)) + 'px';
            wrapperEl.style.transform = 'translateX(0)';
        });
    };
    document.onmouseup = document.ontouchend = function(){ isDragging = false; };

    window.siamHidePanel    = function(){ wrapperEl.style.display='none'; fBadge.style.display='block'; };
    window.siamRestorePanel = function(){ fBadge.style.display='none'; wrapperEl.style.display='block'; };

    // ==========================================
    // UI HELPERS
    // ==========================================
    function showAuraResultPopup(type){
        var p = document.getElementById('siamResultPopup');
        if (!p) return;
        if (type === 'WIN') { p.innerText = "👑 জয় 🎯"; p.style.color = "#00ffcc"; }
        else                { p.innerText = "❌ হার 👑"; p.style.color = "#ff3366"; }
        p.style.display = 'block';
        p.style.animation = 'none'; p.offsetHeight;
        p.style.animation = 'popupZoom 1.2s ease-in-out forwards';
        setTimeout(function(){ p.style.display = 'none'; }, 1200);
    }

    function triggerScan(duration){
        var s = document.getElementById('siamMultiScanner');
        if (!s) return;
        s.style.display = 'block';
        setTimeout(function(){ s.style.display = 'none'; }, duration || 1500);
    }

    function readMarketBalance(){
        try {
            var sels = ['.wallet-balance','.user-balance','.balance-amount','.header-balance','.account-balance','.total-balance','[class*="balance"]','[class*="wallet"]','[class*="Balance"]','[class*="Wallet"]'];
            for (var i=0;i<sels.length;i++){
                var els = document.querySelectorAll(sels[i]);
                for (var j=0;j<els.length;j++){
                    var txt = (els[j].innerText || els[j].textContent || '').trim();
                    if (!txt || txt.length > 60) continue;
                    var m = txt.match(/([\d,]+(?:\.\d+)?)/);
                    if (m){
                        var v = parseFloat(m[1].replace(/,/g,''));
                        if (v > 0 && v < 1e8) return v;
                    }
                }
            }
        } catch(e){}
        return null;
    }

    function updateLiveMarketBalance(){
        var mb = readMarketBalance();
        if (mb !== null) liveMarketBalance = mb;
        var el = document.getElementById('siamBalanceView');
        if (!el) return;
        var total = (liveMarketBalance !== null) ? liveMarketBalance : (initialBalance + balanceDelta);
        var fmt = (Math.abs(total % 1) < 0.001) ? total.toFixed(0) : total.toFixed(2);
        el.innerText = "৳" + fmt;
        if (balanceDelta > 0)      el.style.color = "#00ffcc";
        else if (balanceDelta < 0) el.style.color = "#ff3366";
        else                       el.style.color = "#ffffff";
    }

    function updateMoneyView(){
        var inp = document.getElementById('siamCustomBetInput');
        var base = parseFloat(inp ? inp.value : "5");
        if (isNaN(base) || base <= 0) base = 5;
        var amt = base * Math.pow(2, currentStep);
        var el = document.getElementById('siamMoneyView');
        if (el) el.innerText = "৳" + amt.toFixed(0);
        var sv = document.getElementById('siamStepView');
        if (sv) sv.innerText = currentStep + " (x" + Math.pow(2, currentStep) + ")";
    }
    var betInputEl = document.getElementById('siamCustomBetInput');
    if (betInputEl) betInputEl.addEventListener('input', updateMoneyView);

    function getRadarStatus(step){
        if (step === 0) return { text:"নিরাপদ",    color:"#00ffcc" };
        if (step === 1) return { text:"সতর্ক",     color:"#ffaa00" };
        if (step === 2) return { text:"বিপদ",      color:"#ff8800" };
        if (step === 3) return { text:"ক্রিটিক্যাল", color:"#ff3366" };
        if (step === 4) return { text:"হাই-রিস্ক",  color:"#ff4400" };
        if (step === 5) return { text:"রিকভারি",   color:"#ff00ff" };
        if (step === 6) return { text:"ফাইনাল",    color:"#ff0066" };
        return { text:"ওভারটাইম", color:"#ff0000" };
    }

    function updateRadarView(){
        var el = document.getElementById('siamRadarView');
        if (!el) return;
        var st = getRadarStatus(currentStep);
        el.innerText = st.text;
        el.style.color = st.color;
    }

    function updateTrendModeView(mode){
        var el = document.getElementById('siamTrendModeView');
        if (!el) return;
        if (mode === "HOLD")        { el.innerText = "অপেক্ষা";   el.style.color = "#ffaa00"; }
        else if (mode === "RECOVERY"){ el.innerText = "রিকভারি";  el.style.color = "#ff00ff"; }
        else if (mode === "TRADE")  { el.innerText = "ফলো";      el.style.color = "#00ff88"; }
        else                        { el.innerText = "ফলো";      el.style.color = "#ffff00"; }
    }

    function updatePatternModeView(mode){
        var el = document.getElementById('siamModeView');
        if (!el) return;
        el.innerText = mode || "-";
        el.style.color = "#0096ff";
    }

    function updateLiveView(text, color){
        var el = document.getElementById('siamLiveView');
        if (!el) return;
        el.innerText = text;
        el.style.color = color || "#ff6400";
    }

    function updateTechView(text){
        var el = document.getElementById('siamTechView');
        if (!el) return;
        el.innerText = text || "অপেক্ষা...";
    }

    function updateBackupView(){
        var el = document.getElementById('siamBackupView');
        if (!el) return;
        el.innerText = marketRecording.length + " / " + tradeRecording.length;
    }

    function updateWaitView(){
        var el = document.getElementById('siamWaitView');
        if (!el) return;
        el.innerText = waitPeriods + " / " + MAX_WAIT_PERIODS;
        if (waitPeriods >= MAX_WAIT_PERIODS) el.style.color = "#ff3366";
        else if (waitPeriods > 0) el.style.color = "#ffaa00";
        else el.style.color = "#64ff64";
    }

    function renderLive10Numbers(numbers) {
        var el = document.getElementById('siamHist30View');
        if (!el) return;
        var html = '';
        for (var i = 0; i < numbers.length; i++) {
            var num = numbers[i];
            var color = (i === 4) ? '#ffff00' : (num >= 5 ? '#00ffcc' : '#ff3366');
            html += '<span class="num-box" style="color:' + color + ';">' + num + '</span>';
        }
        el.innerHTML = html || '<span style="color:#666;font-size:9px;">অপেক্ষা...</span>';
    }

    // ==========================================
    // রেকর্ডিং ও ব্যাকআপ
    // ==========================================
    function recordTrade(period, pick, amount, step, result, patternMode, confidence) {
        var record = {
            time: new Date().toISOString(),
            period: period,
            pick: pick,
            amount: amount,
            step: step,
            result: result,
            patternMode: patternMode,
            confidence: confidence
        };
        tradeRecording.push(record);
        if (tradeRecording.length > 100) tradeRecording = tradeRecording.slice(-100);
        totalTradesRecorded++;

        if (patternMode) {
            if (!logicPerformance[patternMode]) {
                logicPerformance[patternMode] = { wins: 0, losses: 0, total: 0 };
            }
            logicPerformance[patternMode].total++;
            if (result === "WIN") logicPerformance[patternMode].wins++;
            else logicPerformance[patternMode].losses++;
        }

        if (marketHistory.length >= 5) {
            patternDatabase.push({
                context: marketHistory.slice(0, 5).map(function(h){ return h.type; }).join(""),
                actual: result === "WIN" ? pick : (pick === "BIG" ? "SMALL" : "BIG")
            });
            if (patternDatabase.length > 200) patternDatabase = patternDatabase.slice(-200);
        }

        console.log("📝 " + period + " " + pick + " ৳" + amount + " [" + result + "] (" + patternMode + ")");
        updateBackupView();
    }

    function recordMarketResult(issue, number, type) {
        marketRecording.push({ issue: issue, number: number, type: type });
        if (marketRecording.length > 200) marketRecording = marketRecording.slice(-200);
        updateBackupView();
    }

    // ==========================================
    // ১০টি অ্যানালাইসিস টেকনোলজি
    // ==========================================
    function getTypeFromNumber(num){
        return (parseInt(num) >= 5) ? "BIG" : "SMALL";
    }

    function analyzeStreak(history) {
        if (!history || history.length < 2) return { type: null, streak: 0 };
        var currentType = history[0].type;
        var streak = 1;
        for (var i = 1; i < history.length; i++) {
            if (history[i].type === currentType) streak++;
            else break;
        }
        return { type: currentType, streak: streak };
    }

    function analyzeAlternating(history) {
        if (!history || history.length < 4) return { isAlternating: false, count: 0 };
        var altCount = 0;
        for (var i = 1; i < Math.min(history.length, 10); i++) {
            if (history[i].type !== history[i-1].type) altCount++;
        }
        return { isAlternating: altCount >= 5, count: altCount };
    }

    function analyzeMajority(history, windowSize) {
        if (!history || history.length === 0) return { type: null, pct: 0 };
        var w = Math.min(history.length, windowSize || 10);
        var big = 0, small = 0;
        for (var i = 0; i < w; i++) {
            if (history[i].type === "BIG") big++;
            else small++;
        }
        var majority = (big >= small) ? "BIG" : "SMALL";
        var pct = (Math.max(big, small) / w) * 100;
        return { type: majority, pct: pct, big: big, small: small };
    }

    function analyzeZigZag(history) {
        if (!history || history.length < 4) return { pattern: null, confidence: 0 };
        var pattern = "";
        for (var i = 0; i < Math.min(history.length, 6); i++) {
            pattern += history[i].type === "BIG" ? "B" : "S";
        }
        if (pattern.length >= 4) {
            var last4 = pattern.slice(0, 4);
            if (last4 === "BSBS" || last4 === "SBSB") {
                var nextType = (last4[0] === "B") ? "BIG" : "SMALL";
                return { pattern: "ZIGZAG", confidence: 75, nextType: nextType };
            }
        }
        return { pattern: null, confidence: 0 };
    }

    function analyzeLive10(numbers, fifthNum, sixthNum) {
        if (!numbers || numbers.length < 10) return { type: null, confidence: 0 };
        var fifthType = (fifthNum >= 5) ? "BIG" : "SMALL";
        var sixthType = (sixthNum >= 5) ? "BIG" : "SMALL";

        if (fifthType === sixthType) {
            return { type: fifthType, confidence: 70, reason: "৫-৬ম " + fifthType };
        }

        var seventhType = (numbers[6] >= 5) ? "BIG" : "SMALL";
        var eighthType = (numbers[7] >= 5) ? "BIG" : "SMALL";
        if (seventhType === eighthType && seventhType === fifthType) {
            return { type: fifthType, confidence: 75, reason: "৫-৬-৮ম " + fifthType };
        }

        var big = 0, small = 0;
        for (var i = 0; i < 10; i++) {
            if (numbers[i] >= 5) big++;
            else small++;
        }
        if (big >= 7) return { type: "BIG", confidence: 65, reason: "লাইভ১০ BIG" };
        if (small >= 7) return { type: "SMALL", confidence: 65, reason: "লাইভ১০ SMALL" };

        return { type: null, confidence: 0 };
    }

    function analyzePatternDatabase(history) {
        if (!history || history.length < 5 || patternDatabase.length < 5) {
            return { type: null, confidence: 0 };
        }
        var context = "";
        for (var i = 0; i < Math.min(history.length, 5); i++) {
            context += history[i].type === "BIG" ? "B" : "S";
        }
        var matches = { BIG: 0, SMALL: 0 };
        for (var j = 0; j < patternDatabase.length; j++) {
            if (patternDatabase[j].context === context) {
                if (patternDatabase[j].actual === "BIG") matches.BIG++;
                else matches.SMALL++;
            }
        }
        var total = matches.BIG + matches.SMALL;
        if (total >= 3) {
            if (matches.BIG > matches.SMALL * 1.5) return { type: "BIG", confidence: Math.min(80, 50 + (matches.BIG / total) * 40) };
            if (matches.SMALL > matches.BIG * 1.5) return { type: "SMALL", confidence: Math.min(80, 50 + (matches.SMALL / total) * 40) };
        }
        return { type: null, confidence: 0 };
    }

    function analyzeMarketPolitics(history) {
        if (!history || history.length < 8) return { manipulation: false, type: null, confidence: 0 };

        var streak = analyzeStreak(history);
        if (streak.streak >= 4) {
            return {
                manipulation: true,
                type: (streak.type === "BIG") ? "SMALL" : "BIG",
                confidence: 60,
                reason: "স্ট্রিক ব্রেক"
            };
        }

        var alt = analyzeAlternating(history);
        if (alt.isAlternating && alt.count >= 6) {
            var nextType = (history[0].type === "BIG") ? "SMALL" : "BIG";
            return { manipulation: true, type: nextType, confidence: 70, reason: "অল্টারনেট চালাকি" };
        }

        var maj10 = analyzeMajority(history, 10);
        var maj5 = analyzeMajority(history, 5);
        if (maj10.type !== maj5.type && maj5.pct >= 80) {
            return { manipulation: true, type: maj5.type, confidence: 65, reason: "মেজরিটি শিফট" };
        }

        return { manipulation: false, type: null, confidence: 0 };
    }

    function analyzeCycle(history) {
        if (!history || history.length < 8) return { type: null, confidence: 0 };
        var pattern = "";
        for (var i = 0; i < 8; i++) {
            pattern += history[i].type === "BIG" ? "B" : "S";
        }
        var cycles = [
            { pat: "BBSSBBSS", next: "B" },
            { pat: "SSBBSSBB", next: "S" },
            { pat: "BSSBBSSB", next: "B" },
            { pat: "SBBSSBBS", next: "S" },
            { pat: "BSBSBSBS", next: "B" },
            { pat: "SBSBSBSB", next: "S" },
            { pat: "BBBSSSBB", next: "B" },
            { pat: "SSSBBBSS", next: "S" }
        ];
        for (var c = 0; c < cycles.length; c++) {
            if (pattern === cycles[c].pat) {
                return {
                    type: cycles[c].next === "B" ? "BIG" : "SMALL",
                    confidence: 75,
                    reason: "সাইকেল"
                };
            }
        }
        var last4 = pattern.slice(0, 4);
        if (last4 === "BBSS" || last4 === "SSBB") {
            var next = (last4[0] === "B") ? "BIG" : "SMALL";
            return { type: next, confidence: 65, reason: "ছোট সাইকেল" };
        }
        return { type: null, confidence: 0 };
    }

    function analyzeGap(history) {
        if (!history || history.length < 12) return { type: null, confidence: 0 };
        var lastBig = -1, lastSmall = -1;
        for (var i = 0; i < Math.min(history.length, 12); i++) {
            if (history[i].type === "BIG" && lastBig === -1) lastBig = i;
            if (history[i].type === "SMALL" && lastSmall === -1) lastSmall = i;
        }
        if (lastBig >= 6) return { type: "BIG", confidence: 70, reason: "BIG ওভারডিউ" };
        if (lastSmall >= 6) return { type: "SMALL", confidence: 70, reason: "SMALL ওভারডিউ" };
        return { type: null, confidence: 0 };
    }

    function analyzeMyTradeHistory() {
        if (tradeRecording.length < 5) return { type: null, confidence: 0 };
        var last5 = tradeRecording.slice(-5);
        var losses = 0;
        for (var i = 0; i < last5.length; i++) {
            if (last5[i].result === "LOSS") losses++;
        }
        if (losses >= 4) {
            var lastPick = last5[last5.length - 1].pick;
            var opp = (lastPick === "BIG") ? "SMALL" : "BIG";
            return { type: opp, confidence: 70, reason: "লস→বিপরীত" };
        }
        return { type: null, confidence: 0 };
    }

    // ==========================================
    // মূল অ্যানালাইসিস — WAIT + SURE SHOT
    // ==========================================
    function followMarketLogic(history){
        if (!history || history.length === 0) {
            return { pick: "NO TRADE", confidence: 0, reason: "ডাটা নেই", mode: "HOLD", patternMode: "HOLD" };
        }
        var last = history[0];
        var lastType = last.type;

        var streak = 1;
        for (var i = 1; i < Math.min(history.length, 5); i++){
            if (history[i].type === lastType) streak++;
            else break;
        }

        var conf = 60 + (streak * 8);
        if (conf > 92) conf = 92;

        return {
            pick: lastType,
            confidence: conf,
            reason: "ফলো " + lastType + " (streak " + streak + ")",
            mode: "TRADE",
            patternMode: "FOLLOW"
        };
    }

    /**
     * ★★★ جدید: WAIT + SURE SHOT সিস্টেম ★★★
     * - সিওর শট (১০০% কনফিডেন্স) পেলে সাথে সাথে ট্রেড
     * - না পেলে HOLD, কিন্তু সর্বোচ্চ ২ পিরিয়ড
     * - ২ পিরিয়ড পরও না পেলে বাধ্য হয়ে بهترین দিকে ট্রেড
     */
    function strictRecoveryAnalysis(history, fifthNum, sixthNum, liveNumbers){
        if (!history || history.length < 5) {
            return followMarketLogic(history);
        }

        var streak = analyzeStreak(history);
        var alt = analyzeAlternating(history);
        var maj10 = analyzeMajority(history, 10);
        var maj5 = analyzeMajority(history, 5);
        var zigzag = analyzeZigZag(history);
        var live10 = analyzeLive10(liveNumbers, fifthNum, sixthNum);
        var pdb = analyzePatternDatabase(history);
        var politics = analyzeMarketPolitics(history);
        var cycle = analyzeCycle(history);
        var gap = analyzeGap(history);
        var myHist = analyzeMyTradeHistory();

        var votes = { BIG: 0, SMALL: 0 };
        var techList = [];
        var analysisLines = [];
        var patternMode = "";
        var techCount = 0;

        function addVote(type, weight, reason, mode, techName){
            if (!type) return;
            if (type === "BIG") votes.BIG += weight;
            else if (type === "SMALL") votes.SMALL += weight;
            techCount++;
            if (techName) techList.push(techName + ":" + type.charAt(0));
            if (reason) analysisLines.push(reason);
            if (mode && !patternMode) patternMode = mode;
        }

        // FOLLOW — বেস ভোট
        addVote(history[0].type, 2.0, "ফলো→" + history[0].type, "FOLLOW", "ফলো");

        if (streak.streak >= 4) {
            var bt = (streak.type === "BIG") ? "SMALL" : "BIG";
            addVote(bt, 2.5, "স্ট্রিক" + streak.streak + "→" + bt, "STREAK_BREAK", "স্ট্রিক");
        } else if (streak.streak >= 2) {
            addVote(streak.type, 1.5, "স্ট্রিক" + streak.streak + "→" + streak.type, "STREAK_FOLLOW", "স্ট্রিক");
        }

        if (alt.isAlternating && alt.count >= 5) {
            var nt = (history[0].type === "BIG") ? "SMALL" : "BIG";
            addVote(nt, 2.5, "অল্টারনেট→" + nt, "ALTERNATE", "অল্টার");
        }

        if (maj10.pct >= 60) addVote(maj10.type, 1.5, "মেজ10(" + maj10.pct.toFixed(0) + "%)", "MAJORITY", "মেজ10");
        if (maj5.pct >= 70) addVote(maj5.type, 1.0, "মেজ5", null, "মেজ5");

        if (zigzag.pattern === "ZIGZAG") addVote(zigzag.nextType, 2.0, "ঝিকঝাক→" + zigzag.nextType, "ZIGZAG", "ঝিকঝাক");

        if (live10.type) addVote(live10.type, 1.5, live10.reason, "LIVE10", "লাইভ");

        if (pdb.type) addVote(pdb.type, 1.5, "প্যাটার্ন→" + pdb.type, "PATTERN_DB", "প্যাটার্ন");

        if (politics.manipulation) addVote(politics.type, 2.5, "পলিটিক্স→" + politics.type, "POLITICS", "পলিটিক্স");

        if (cycle.type) addVote(cycle.type, 2.0, cycle.reason + "→" + cycle.type, "CYCLE", "সাইকেল");

        if (gap.type) addVote(gap.type, 1.5, gap.reason, "GAP", "গ্যাপ");

        if (myHist.type) addVote(myHist.type, 1.5, myHist.reason, "MY_HISTORY", "হিস্ট্রি");

        var totalVotes = votes.BIG + votes.SMALL;
        if (totalVotes === 0) {
            return {
                pick: "NO TRADE", confidence: 0,
                reason: "কোন সিগন্যাল নেই", mode: "HOLD",
                patternMode: "HOLD", techList: ["সব নিষ্ক্রিয়"]
            };
        }

        var pick = (votes.BIG > votes.SMALL) ? "BIG" : "SMALL";
        var winningVotes = Math.max(votes.BIG, votes.SMALL);
        var confidence = Math.round((winningVotes / totalVotes) * 100);
        if (confidence > 100) confidence = 100;

        // ★★★ ১০০% কনফিডেন্স ★★★
        var isUnanimous = (votes.BIG === 0 || votes.SMALL === 0);
        if (isUnanimous) confidence = 100;

        // ★★★ SURE SHOT চেক ★★★
        // সিওর শট = unanimous + কমপক্ষে ৪টি টেকনোলজি + কনফিডেন্স ১০০
        var isSureShot = isUnanimous && techCount >= 4 && confidence === 100;
        // অথবা কনফিডেন্স >= ৯০ এবং টেকনোলজি >= ৫
        if (!isSureShot && confidence >= 90 && techCount >= 5) isSureShot = true;

        if (isSureShot) {
            // ★ সিওর শট পেয়েছি → সাথে সাথে ট্রেড ★
            waitPeriods = 0;
            return {
                pick: pick,
                confidence: confidence,
                reason: "🎯 SURE SHOT! " + analysisLines.slice(0, 2).join("+"),
                mode: "TRADE",
                patternMode: "SURE_SHOT",
                techList: techList,
                isSureShot: true
            };
        }

        // ★★★ সিওর শট পাইনি → WAIT ★★★
        // waitPeriods বাড়াও
        waitPeriods++;

        if (waitPeriods >= MAX_WAIT_PERIODS) {
            // ★ ২ পিরিয়ড অপেক্ষা শেষ → বাধ্য হয়ে ট্রেড ★
            waitPeriods = 0;
            return {
                pick: pick,
                confidence: confidence,
                reason: "⏳ বাধ্যতামূলক " + pick + " (" + confidence + "%)",
                mode: "TRADE",
                patternMode: patternMode || "FORCED",
                techList: techList,
                isForced: true
            };
        }

        // ★ WAIT — অপেক্ষা করবে ★
        return {
            pick: "NO TRADE",
            confidence: confidence,
            reason: "⏳ অপেক্ষা (" + confidence + "%) - সিওর শট খুঁজছি",
            mode: "HOLD",
            patternMode: patternMode || "WAIT",
            techList: techList
        };
    }

    function analyzeNewLogic(history, fifthNum, sixthNum, liveNumbers){
        if (!history || history.length === 0) {
            return { pick: "NO TRADE", confidence: 0, reason: "ডাটা নেই", mode: "HOLD", patternMode: "HOLD" };
        }

        // ★★★ স্টেপ ০-২: FOLLOW মোড (পুরনো লজিক) ★★★
        if (currentStep < 3 && lossStreakForRecovery < 3) {
            followMode = "FOLLOW";
            waitPeriods = 0;
            var fRes = followMarketLogic(history);
            updateLiveView("ফলো মোড", "#00ff88");
            return fRes;
        }

        // ★★★ স্টেপ ৩+: WAIT + SURE SHOT ★★★
        followMode = "RECOVERY";
        var res = strictRecoveryAnalysis(history, fifthNum, sixthNum, liveNumbers);
        updateLiveView("রিকভারি মোড", "#ff00ff");
        return res;
    }

    // ==========================================
    // ENGINE STOP & TOGGLE
    // ==========================================
    function stopEngineWithReason(reason){
        isEngineRunning = false;
        var st = document.getElementById("siamStatText");
        if (st){ st.innerText = reason; st.style.color = "#ff0000"; }
        var btn = document.getElementById('siamStartBtn');
        if (btn) btn.innerText = "START";
    }

    window.siamToggleEngine = function(){
        isEngineRunning = !isEngineRunning;
        var btn = document.getElementById('siamStartBtn');
        var det = document.getElementById('siamDetailStats');
        var stat = document.getElementById('siamStatText');

        if (isEngineRunning){
            btn.innerText = "STOP";
            det.style.display = "block";
            stat.innerText = "চালু"; stat.style.color = "#00ffcc";

            winCount = 0; lossCount = 0; currentStep = 0; totalTrade = 0;
            maxWinStreak = 0; maxLossStreak = 0; currentWinStreak = 0; currentLossStreak = 0;
            maxStepReached = 0;
            activePick = "NO TRADE"; activePeriod = null; betExecutedForPeriod = null;
            lastBetAmount = 0;
            marketHistory = [];
            lastActualType = null;
            followMode = "FOLLOW";
            lossStreakForRecovery = 0;
            lastAnalysis = null;
            waitPeriods = 0;

            tradeRecording = [];
            marketRecording = [];
            patternDatabase = [];
            logicPerformance = {};
            totalTradesRecorded = 0;

            var autoBal = readMarketBalance();
            var bi = document.getElementById('siamBalanceInput');
            if (autoBal !== null){
                initialBalance = autoBal;
                liveMarketBalance = autoBal;
                if (bi) bi.value = autoBal.toFixed(0);
            } else {
                initialBalance = parseFloat(bi ? bi.value : "1000");
                if (isNaN(initialBalance) || initialBalance <= 0) initialBalance = 1000;
                liveMarketBalance = initialBalance;
            }
            balanceDelta = 0;
            updateLiveMarketBalance(); updateMoneyView(); updateRadarView();
            updateTrendModeView("TRADE"); updatePatternModeView("-");
            updateLiveView("ফলো মোড", "#00ff88");
            updateTechView("অপেক্ষা...");
            updateBackupView();
            updateWaitView();
            renderLive10Numbers([]);

            ['siamWinView','siamLossView','siamTotalTradeView','siamMaxWinView','siamMaxLossView'].forEach(function(id){
                var e = document.getElementById(id); if (e) e.innerText = "0";
            });
            var p1 = document.getElementById('siamPatternView'); if (p1) p1.innerText = "-";
            var p2 = document.getElementById('siamConfidenceView'); if (p2) p2.innerText = "0%";
            triggerScan(1500);
        } else {
            btn.innerText = "START";
            det.style.display = "none";
            stat.innerText = "বন্ধ"; stat.style.color = "#ffaa00";
            var s = document.getElementById('siamMultiScanner'); if (s) s.style.display = 'none';
        }
    };

    // ==========================================
    // API ডাটা ফেচিং
    // ==========================================
    async function fetchHistoryData(){
        try {
            var url = "https://draw.ar-lottery01.com/WinGo/WinGo_30S/GetHistoryIssuePage.json?pageNo=1&pageSize=50&t=" + Date.now();
            var res = await fetch(url, { cache: "no-store" });
            var json = await res.json();
            var list = (json && json.data && (json.data.list || json.data.records)) || [];
            if (list.length >= 20) return list;
        } catch(e){}
        var allList = [];
        for (var pg = 1; pg <= 4; pg++){
            try {
                var url2 = "https://draw.ar-lottery01.com/WinGo/WinGo_30S/GetHistoryIssuePage.json?pageNo=" + pg + "&pageSize=10&t=" + Date.now();
                var res2 = await fetch(url2, { cache: "no-store" });
                var json2 = await res2.json();
                var list2 = (json2 && json2.data && (json2.data.list || json2.data.records)) || [];
                if (!list2.length) break;
                allList = allList.concat(list2);
                if (allList.length >= 30) break;
            } catch(e){ break; }
        }
        var seen = {}, unique = [];
        for (var i = 0; i < allList.length; i++){
            if (!seen[allList[i].issueNumber]){
                seen[allList[i].issueNumber] = true;
                unique.push(allList[i]);
            }
        }
        unique.sort(function(a,b){
            try {
                var ai = BigInt(a.issueNumber), bi = BigInt(b.issueNumber);
                return ai > bi ? -1 : (ai < bi ? 1 : 0);
            } catch(e){ return 0; }
        });
        return unique;
    }

    // ==========================================
    // ডাটা প্রসেসিং লুপ
    // ==========================================
    async function fetchApiData(){
        if (!isEngineRunning) return;
        try {
            var list = await fetchHistoryData();
            if (!list || list.length === 0) return;

            var topPeriodStr = list[0].issueNumber;
            var topPeriodLastDigit = parseInt(topPeriodStr.slice(-1));
            var nextIss = (BigInt(topPeriodStr) + 1n).toString();
            var latestResult = list[0].number;

            var liveNumbers = [];
            for (var i = 9; i >= 0; i--) {
                if (list[i]) liveNumbers.push(parseInt(list[i].number));
            }
            renderLive10Numbers(liveNumbers);

            var fifthNumber = liveNumbers[4];
            var sixthNumber = liveNumbers[5];

            marketHistory = [];
            for (var i = 0; i < Math.min(list.length, 30); i++){
                var num = parseInt(list[i].number);
                marketHistory.push({
                    num: num,
                    type: getTypeFromNumber(num),
                    issue: list[i].issueNumber
                });
            }
            if (marketHistory.length > 0) {
                lastActualType = marketHistory[0].type;
            }

            if (marketRecording.length === 0 || marketRecording[marketRecording.length - 1].issue !== topPeriodStr) {
                recordMarketResult(topPeriodStr, latestResult, lastActualType);
            }

            if (activePeriod && activePeriod !== nextIss){
                var numVal = parseInt(latestResult);
                var actualType = getTypeFromNumber(numVal);

                if (lastBetAmount > 0){
                    var won = (activePick === actualType);
                    var resultStr = won ? "WIN" : "LOSS";

                    recordTrade(activePeriod, activePick, lastBetAmount, currentStep - (won ? 0 : 1), resultStr,
                        lastAnalysis ? lastAnalysis.patternMode : "UNKNOWN",
                        lastAnalysis ? lastAnalysis.confidence : 0);

                    if (won){
                        winCount++;
                        currentStep = 0;
                        lossStreakForRecovery = 0;
                        waitPeriods = 0;
                        currentWinStreak++; currentLossStreak = 0;
                        if (currentWinStreak > maxWinStreak) maxWinStreak = currentWinStreak;
                        balanceDelta += lastBetAmount;
                        showAuraResultPopup("WIN");
                    } else {
                        lossCount++;
                        currentStep++;
                        lossStreakForRecovery++;
                        if (currentStep > maxStepReached) maxStepReached = currentStep;
                        currentLossStreak++; currentWinStreak = 0;
                        if (currentLossStreak > maxLossStreak) maxLossStreak = currentLossStreak;
                        balanceDelta -= lastBetAmount;
                        showAuraResultPopup("LOSS");
                    }

                    totalTrade = winCount + lossCount;
                    var w  = document.getElementById("siamWinView");        if (w)  w.innerText  = winCount;
                    var l  = document.getElementById("siamLossView");       if (l)  l.innerText  = lossCount;
                    var tt = document.getElementById("siamTotalTradeView"); if (tt) tt.innerText = totalTrade;
                    var mw = document.getElementById("siamMaxWinView");     if (mw) mw.innerText = maxWinStreak;
                    var ml = document.getElementById("siamMaxLossView");    if (ml) ml.innerText = maxLossStreak;
                    updateMoneyView(); updateLiveMarketBalance(); updateRadarView();
                }
                lastBetAmount = 0;
            }

            if (activePeriod !== nextIss){
                activePeriod = nextIss;
                betExecutedForPeriod = null;

                if (liveNumbers.length >= 10 && marketHistory.length >= 5) {
                    var result = analyzeNewLogic(marketHistory, fifthNumber, sixthNumber, liveNumbers);
                    activePick = result.pick;
                    lastAnalysis = result;

                    var ptEl = document.getElementById("siamPatternView"); if (ptEl) ptEl.innerText = result.reason || "-";
                    var cfEl = document.getElementById("siamConfidenceView"); if (cfEl) cfEl.innerText = (result.confidence||0) + "%";
                    var svEl = document.getElementById("siamSignalView");
                    if (svEl) svEl.innerText = result.pick === "NO TRADE" ? "অপেক্ষা" : (result.pick === "BIG" ? "বিগ" : "স্মল");

                    var mode = result.mode || "HOLD";
                    updateTrendModeView(mode);
                    updatePatternModeView(result.patternMode || "-");
                    updateRadarView();
                    updateWaitView();

                    if (result.techList && result.techList.length > 0) {
                        updateTechView(result.techList.join(" | "));
                    } else if (result.analysisLines) {
                        updateTechView(result.analysisLines.join(" | "));
                    }
                } else if (marketHistory.length > 0) {
                    var fb = followMarketLogic(marketHistory);
                    activePick = fb.pick;
                    lastAnalysis = fb;
                    var ptEl3 = document.getElementById("siamPatternView"); if (ptEl3) ptEl3.innerText = fb.reason || "-";
                    var cfEl3 = document.getElementById("siamConfidenceView"); if (cfEl3) cfEl3.innerText = (fb.confidence||0) + "%";
                    var svEl3 = document.getElementById("siamSignalView"); if (svEl3) svEl3.innerText = fb.pick === "BIG" ? "বিগ" : "স্মল";
                    updateTrendModeView("TRADE");
                    updatePatternModeView("FOLLOW");
                    updateTechView("ফলব্যাক ফলো");
                } else {
                    activePick = "NO TRADE";
                    var ptEl2 = document.getElementById("siamPatternView"); if (ptEl2) ptEl2.innerText = "ডাটার জন্য অপেক্ষা...";
                    var svEl2 = document.getElementById("siamSignalView"); if (svEl2) svEl2.innerText = "অপেক্ষা";
                    updateTrendModeView("HOLD");
                }
            }
        } catch(e){ }
    }

    // ==========================================
    // ট্রেড এক্সিকিউশন লুপ
    // ==========================================
    function runEngineTicks(){
        if (!isEngineRunning) return;
        var now = new Date();
        var secLeft = 30 - (Math.floor(now.getTime() / 1000) % 30);
        var tmr = document.getElementById("siamTimerView");
        if (tmr) tmr.innerText = "00:" + (secLeft < 10 ? "0" : "") + secLeft;

        if (!activePeriod) return;
        var pEl = document.getElementById("siamPeriodView"); if (pEl) pEl.innerText = activePeriod;
        updateRadarView();

        if (secLeft <= 27 && secLeft >= 7 && betExecutedForPeriod !== activePeriod){
            betExecutedForPeriod = activePeriod;

            if (activePick === "NO TRADE"){
                console.log("⏳ অপেক্ষা: " + (document.getElementById("siamPatternView")?.innerText || ""));
                return;
            }

            var baseInput = document.getElementById("siamCustomBetInput");
            var base = parseFloat(baseInput ? baseInput.value : "5");
            if (isNaN(base) || base <= 0) base = 5;
            var finalAmt = base * Math.pow(2, currentStep);

            var curBal = (liveMarketBalance !== null) ? liveMarketBalance : (initialBalance + balanceDelta);
            if (finalAmt > curBal){
                stopEngineWithReason("NO FUNDS");
                console.log("💸 ব্যালেন্স কম — পরের বাজি ৳" + finalAmt + " > ৳" + curBal.toFixed(0));
                return;
            }

            lastBetAmount = finalAmt;
            var targetText = (activePick === "BIG") ? "Big" : "Small";

            var initialDelay = 1000 + Math.floor(Math.random() * 1000);
            console.log("⏳ " + targetText + " ট্রেড " + initialDelay + "ms পরে শুরু হবে...");

            setTimeout(function() {
                var matches = [];
                document.querySelectorAll("div, button, span, a").forEach(function(el){
                    var t = (el.innerText || "").trim();
                    if (t.toUpperCase() === targetText.toUpperCase() && el.offsetHeight > 0 && el.offsetWidth > 0){
                        matches.push(el);
                    }
                });
                matches.forEach(function(el){
                    var hasChild = false;
                    for (var k=0; k<el.children.length; k++){
                        var ct = (el.children[k].innerText || "").trim();
                        if (ct.toUpperCase() === targetText.toUpperCase()){ hasChild = true; break; }
                    }
                    if (!hasChild) el.click();
                });

                setTimeout(function(){
                    document.querySelectorAll("input").forEach(function(inp){
                        if (inp.type === "number" && inp.id !== "siamCustomBetInput" && inp.id !== "siamBalanceInput"){
                            inp.value = finalAmt;
                            inp.dispatchEvent(new Event("input",  { bubbles: true }));
                            inp.dispatchEvent(new Event("change", { bubbles: true }));
                        }
                    });

                    setTimeout(function(){
                        document.querySelectorAll("button, div").forEach(function(b){
                            var txt = (b.innerText || "").toUpperCase();
                            if (txt.includes("CONFIRM") || txt.includes("BUY") || txt.includes("TOTAL")){
                                b.click();
                            }
                        });
                        console.log("✅ " + targetText + " ৳" + finalAmt + " ট্রেড সম্পন্ন");
                    }, 1000);
                }, 500);
            }, initialDelay);
        }
    }

    // ============ BOOT ============
    setTimeout(function(){ updateMoneyView(); updateRadarView(); updateTrendModeView("TRADE"); }, 100);
    setInterval(fetchApiData, 1000);
    setInterval(runEngineTicks, 1000);
    setInterval(updateLiveMarketBalance, 1000);
})();