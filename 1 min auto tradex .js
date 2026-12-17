// ==UserScript==
// @name         𝗡𝗫 𝗫𝗛𝗔𝗪𝗢𝗡 – AUTO TRADEX (NX OFFICIAL 1M + ADMIN)
// @namespace    http://tampermonkey.net/
// @version      3.1.0
// @description  NX XHAWON | NX OFFICIAL Logic for WinGo 1 Min + Firebase Admin Control
// @author       𝗡𝗫 𝗫𝗛𝗔𝗪𝗢𝗡
// @match        *://*/*
// @grant        none
// ==/UserScript==

(function() {
    ['nxUltimateWrapper', 'nxFloatBadge', 'nxScannerOverlay', 'nxMultiScanner', 'nxResultPopup', 'nxExternalScript'].forEach(function(id) {
        var el = document.getElementById(id);
        if (el) el.remove();
    });

    // ==========================================
    // 🔐 FIREBASE ADMIN CONTROL
    // ==========================================
    const firebaseConfig = {
        apiKey: "AIzaSyAqW8zmQPiG3tM-dOMnJCZ4YF75qncF9Uk",
        authDomain: "ff-tournament-c8552.firebaseapp.com",
        databaseURL: "https://ff-tournament-c8552-default-rtdb.firebaseio.com",
        projectId: "ff-tournament-c8552",
        storageBucket: "ff-tournament-c8552.firebasestorage.app",
        messagingSenderId: "579444442534",
        appId: "1:579444442534:web:8272e49d342a6e5ca4bb67",
        measurementId: "G-WPBLWZQ7S1"
    };

    let db;
    let userStatus = "pending";
    let expiresAt = 0;
    let deviceId = localStorage.getItem('drx_device_id');
    if (!deviceId) {
        deviceId = 'DRX-' + Math.random().toString(36).substring(2, 8).toUpperCase();
        localStorage.setItem('drx_device_id', deviceId);
    }
    let userIP = "Fetching...";
    let browserInfo = navigator.userAgent.substring(0, 60);

    function loadFirebase(callback) {
        if (typeof firebase !== 'undefined') { callback(); return; }
        let s1 = document.createElement('script');
        s1.src = "https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js";
        document.head.appendChild(s1);
        let s2 = document.createElement('script');
        s2.src = "https://www.gstatic.com/firebasejs/10.7.1/firebase-database-compat.js";
        document.head.appendChild(s2);
        
        let att = 0;
        let chk = setInterval(() => {
            att++;
            if (typeof firebase !== 'undefined' || att > 50) {
                clearInterval(chk);
                if (typeof firebase !== 'undefined') callback();
            }
        }, 200);
    }

    const showLockScreen = (msg) => {
        let lockDiv = document.getElementById('drx-admin-lock');
        if (!lockDiv) {
            lockDiv = document.createElement('div');
            lockDiv.id = 'drx-admin-lock';
            lockDiv.style.cssText = "position:fixed;top:0;left:0;width:100vw;height:100vh;background:#000;color:#00ffcc;z-index:99999999;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:'Orbitron', monospace;text-align:center;text-shadow:0 0 20px #00ffcc;";
            document.body.appendChild(lockDiv);
            document.body.style.overflow = 'hidden';
        }
        lockDiv.innerHTML = `
            <div style="font-size:26px;margin-bottom:15px;font-weight:bold;color:#f00;">${msg}</div>
            <div style="font-size:16px;color:#fff;text-shadow:none;background:#111;padding:10px 20px;border-radius:5px;border:1px dashed #00ffcc;">
                DEVICE ID: <span style="color:#00ffcc;font-weight:bold;">${deviceId}</span>
            </div>
            <div style='font-size:12px;color:#666;margin-top:20px;text-shadow:none;'>Contact Admin to Activate or Renew.</div>
        `;
    };
    const removeLockScreen = () => {
        let lockDiv = document.getElementById('drx-admin-lock');
        if (lockDiv) { lockDiv.remove(); document.body.style.overflow = ''; }
    };

    window._checkAdminStatus = () => {
        if (userStatus === 'blocked') { showLockScreen("ACCESS DENIED: BANNED"); if(window.nxToggleEngine && isEngineRunning) window.nxToggleEngine(); return true; }
        if (userStatus === 'pending') { showLockScreen("SYSTEM LOCKED: PENDING"); if(window.nxToggleEngine && isEngineRunning) window.nxToggleEngine(); return true; }
        if (Date.now() > expiresAt) { showLockScreen("SYSTEM EXPIRED: RENEW"); if(window.nxToggleEngine && isEngineRunning) window.nxToggleEngine(); return true; }
        removeLockScreen(); return false;
    };

    loadFirebase(() => {
        firebase.initializeApp(firebaseConfig);
        db = firebase.database();

        fetch('https://api.ipify.org?format=json')
            .then(res => res.json())
            .then(data => { 
                userIP = data.ip; 
                db.ref('drx_users/' + deviceId).update({ ip: userIP, browser: browserInfo });
            }).catch(() => { userIP = "Unknown"; });

        db.ref('drx_users/' + deviceId).on('value', (snapshot) => {
            const data = snapshot.val();
            if (data) {
                userStatus = data.status || "pending";
                expiresAt = data.expiresAt || 0;
                
                if (data.command === 'STOP') {
                    if (window.nxToggleEngine && isEngineRunning) window.nxToggleEngine();
                    alert("ADMIN FORCED STOP YOUR BOT!");
                    db.ref('drx_users/' + deviceId).update({ command: null });
                }
                _checkAdminStatus();
            } else {
                db.ref('drx_users/' + deviceId).set({
                    deviceId: deviceId, status: 'pending', expiresAt: 0, regTime: Date.now(), ip: userIP, browser: browserInfo
                });
                _checkAdminStatus();
            }
        });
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

        .nx-recovery-badge {
            display: none; justify-content: center; align-items: center;
            background: linear-gradient(90deg, #ff3366, #ffaa00); color: #000;
            font-family: 'Orbitron', monospace; font-size: 7px; font-weight: 900;
            padding: 2px; border-radius: 4px; margin: 3px 0;
            animation: auraBadgePulse 1.5s infinite;
        }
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
    floatBadge.innerText = "👑 𝗡𝗫 𝗫𝗛𝗔𝗪𝗢𝗡 (1M) 👑";
    document.body.appendChild(floatBadge);

    var wrapper = document.createElement('div');
    wrapper.id = 'nxUltimateWrapper';
    wrapper.innerHTML = `
        <div id="nxMainPanel">
            <div class="nx-header" id="nxDragHeader">
                <span>👑 𝗡𝗫 𝗫𝗛𝗔𝗪𝗢𝗡 (1M) 👑</span>
                <span style="cursor:pointer; font-weight:900;" onclick="document.getElementById('nxUltimateWrapper').remove();document.getElementById('nxFloatBadge').remove();document.getElementById('nxMultiScanner').remove();document.getElementById('nxResultPopup').remove();">✕</span>
            </div>
            <div class="nx-sub-title">🤖 NX OFFICIAL ENGINE (1M) 🤖</div>
            <div style="border:1px solid #ffaa00; color:#ffaa00; font-family:'Orbitron',monospace; font-size:6.5px; font-weight:800; padding:2px; border-radius:5px; margin-bottom:3px; background:rgba(0,0,0,0.2);">🔥 WINGO 1 MINUTE 🔥</div>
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
                <div class="nx-stat-line"><span>ক্লক:</span><span id="nxTimerView" style="color:#00ffcc; font-weight:bold;">01:00</span></div>
                <div class="nx-stat-line"><span>লজিক:</span><span id="nxLogicView" style="color:#ff00ff; font-weight:bold;">NX OFFICIAL</span></div>
                <div class="nx-stat-line"><span>প্যাটার্ন:</span><span id="nxPatternView" style="color:#00ffcc; font-weight:bold; text-align:right;">-</span></div>
                <div class="nx-stat-line"><span>AI সিগন্যাল:</span><span id="nxSignalView" style="color:#ffaa00; font-weight:bold;">অপেক্ষা</span></div>

                <div class="nx-recovery-badge" id="nxRecoveryBadge">🟠 RECOVERY MODE ON 🟠</div>

                <div class="nx-money-box">
                    <span class="label">💰 স্টেপ টাকা:</span>
                    <span id="nxMoneyView">৳100</span>
                </div>

                <div class="nx-step-box">
                    <span class="label">📊 স্টেপ:</span>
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

    // ==========================================
    // 🧠 ভেরিয়েবল স্টেট
    // ==========================================
    var isEngineRunning = false;
    var activePeriod = null;
    var activePick = "BIG";
    var betExecutedForPeriod = null;
    var winCount = 0, lossCount = 0, currentStep = 0;
    var totalTrade = 0;
    var maxWinStreak = 0, maxLossStreak = 0;
    var currentWinStreak = 0, currentLossStreak = 0;
    
    var initialBalance = 1000;
    var balanceDelta = 0;
    var lastBetAmount = 0;

    var isRecovery = false;
    var lossStreak = 0;

    // ==========================================
    // 🧠 লজিক: NX OFFICIAL (Main/Reverse + Plus)
    // ==========================================
    function getAdvancedPrediction(numbers) {
        if (numbers.length < 10) return { pick: "NO TRADE", pattern: "ডেটা যথেষ্ট নয়" };

        var first_num = numbers[0];
        var next_9 = numbers.slice(1, 10);
        var last_num = numbers[9];

        var count = next_9.filter(function(n) { return n === first_num; }).length;

        var main_map = {1:"BIG", 2:"SMALL", 3:"BIG", 4:"BIG", 5:"SMALL", 6:"BIG", 7:"SMALL", 8:"SMALL", 9:"SMALL"};
        var reverse_map = {1:"SMALL", 2:"BIG", 3:"SMALL", 4:"SMALL", 5:"BIG", 6:"SMALL", 7:"BIG", 8:"BIG", 9:"BIG"};

        var base_sig = null, base_pat = "";

        if (first_num === 0) {
            if ([1,3,6,8].includes(last_num)) base_sig = "BIG";
            else base_sig = "SMALL";
            base_pat = "SPECIAL (0→" + last_num + ")";
        }
        else if (count >= 1) {
            base_sig = reverse_map[first_num];
            base_pat = "REVERSE (" + first_num + "→" + base_sig + ")";
        }
        else {
            base_sig = main_map[first_num];
            base_pat = "MAIN (" + first_num + "→" + base_sig + ")";
        }

        if (!base_sig) return { pick: "NO TRADE", pattern: "NO BASE SIGNAL" };

        if (!isRecovery) {
            return { pick: base_sig, pattern: base_pat };
        }

        var plus_sum = first_num + last_num;

        if (plus_sum === 0) return { pick: "NO TRADE", pattern: "PLUS SKIP (0)" };
        
        var plus_sig = "";
        if (plus_sum >= 1 && plus_sum <= 4) plus_sig = "SMALL";
        else if (plus_sum >= 5 && plus_sum <= 9) plus_sig = "BIG";
        else if (plus_sum === 10) plus_sig = "SMALL";
        else return { pick: "NO TRADE", pattern: "PLUS NO TRADE (" + plus_sum + ")" };

        if (base_sig === plus_sig) {
            return { pick: base_sig, pattern: base_pat + " + PLUS(" + plus_sum + ") ✅" };
        } else {
            return { pick: "NO TRADE", pattern: "WAIT (" + base_pat + " ≠ PLUS)" };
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
    // 💵 মার্কেট ব্যালেন্স
    // ==========================================
    function readMarketBalance() {
        try {
            var balSelectors = ['.wallet-balance', '.user-balance', '.balance-amount', '.header-balance', '.account-balance', '.total-balance', '[class*="balance"]', '[class*="wallet"]', '[class*="Balance"]', '[class*="Wallet"]'];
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
        } catch (e) { }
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

    window.nxToggleEngine = function() {
        if (window._checkAdminStatus()) return;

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
            
            isRecovery = false;
            lossStreak = 0;
            document.getElementById('nxRecoveryBadge').style.display = 'none';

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

    // ==========================================
    // 🔄 API ফেচ (WinGo 1 Min)
    // ==========================================
    async function fetchApiData() {
        if (!isEngineRunning) return;
        if (window._checkAdminStatus()) return;
        try {
            var apiUrl = "https://draw.ar-lottery01.com/WinGo/WinGo_1M/GetHistoryIssuePage.json?pageNo=1&pageSize=20&t=" + Date.now();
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

                            if (isRecovery) {
                                isRecovery = false;
                                lossStreak = 0;
                                document.getElementById('nxRecoveryBadge').style.display = 'none';
                                console.log("✅ RECOVERY WIN! Normal Mode ON");
                            }

                        } else {
                            lossCount++; currentStep++;
                            currentLossStreak++; currentWinStreak = 0;
                            if (currentLossStreak > maxLossStreak) maxLossStreak = currentLossStreak;
                            balanceDelta -= lastBetAmount;
                            showAuraResultPopup("LOSS");

                            lossStreak++;
                            if (lossStreak >= 3 && !isRecovery) {
                                isRecovery = true;
                                document.getElementById('nxRecoveryBadge').style.display = 'flex';
                                console.log("⚠️ 3 LOSS! RECOVERY MODE ON");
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

                    var numbers = list.slice(0, 10).map(function(item) { return parseInt(item.number); });

                    var resultObj = getAdvancedPrediction(numbers);
                    activePick = resultObj.pick;
                    
                    var ptEl = document.getElementById("nxPatternView"); if (ptEl) ptEl.innerText = resultObj.pattern;
                    var lgEl = document.getElementById("nxLogicView"); if (lgEl) lgEl.innerText = isRecovery ? "NX OFFICIAL (RECOVERY)" : "NX OFFICIAL";
                }
            }
        } catch (e) { console.warn("NX ইঞ্জিন ফেচ এরর:", e); }
    }

    // ==========================================
    // ⏱️ টাইমার এবং অটো-ক্লিক (1 Min = 60s)
    // ==========================================
    function runEngineTicks() {
        if (!isEngineRunning) return;
        var now = new Date();
        var secLeft = 60 - (Math.floor(now.getTime() / 1000) % 60);
        var tmrEl = document.getElementById("nxTimerView");
        
        var minStr = Math.floor(secLeft / 60).toString().padStart(2, '0');
        var secStr = (secLeft % 60).toString().padStart(2, '0');
        if (tmrEl) tmrEl.innerText = minStr + ":" + secStr;

        if (activePeriod) {
            var pEl = document.getElementById("nxPeriodView"); if (pEl) pEl.innerText = activePeriod;
            var sEl = document.getElementById("nxSignalView"); if (sEl) sEl.innerText = activePick;

            if (secLeft === 58 && betExecutedForPeriod !== activePeriod) {
                triggerAuraScan(1000);
            }

            if (secLeft === 57 && betExecutedForPeriod !== activePeriod) {
                if (activePick === "NO TRADE") {
                    betExecutedForPeriod = activePeriod;
                    console.log("⏸ ট্রেড নেই — লজিক মেলেনি");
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