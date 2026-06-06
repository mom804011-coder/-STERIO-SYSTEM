/* =======================================================
   🚫 1️⃣ جدار حماية النظام الآمن (ANTI-BAN FIREWALL)
   يمنع الأعضاء المحظورين من تصفح أي صفحة في الموقع وتدمير الجلسة
   ======================================================= */
(function() {
    // جلب الـ UID الخاص بالمستخدم الحالي المخزن عند تسجيل الدخول
    const localUid = localStorage.getItem("current_user_uid"); 
    
    if (localUid && localStorage.getItem(`banned_status_${localUid}`) === "true") {
        // تدمير الهيكل بالكامل واستبداله بواجهة حظر سيبرانية صارمة ذات وميض أحمر
        document.documentElement.innerHTML = `
        <head>
            <meta charset="UTF-8">
            <title>ACCESS DENIED // STERIO SYSTEM</title>
            <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;700&display=swap" rel="stylesheet">
            <style>
                body {
                    background: #03050d;
                    color: #ff3344;
                    height: 100vh;
                    margin: 0;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    font-family: 'Fira Code', monospace;
                    text-align: center;
                    overflow: hidden;
                }
                .ban-box {
                    border: 2px solid #ff3344;
                    padding: 40px;
                    background: rgba(255, 51, 68, 0.03);
                    box-shadow: 0 0 30px rgba(255, 51, 68, 0.2);
                    border-radius: 8px;
                    max-width: 600px;
                }
                h1 {
                    font-size: 28px;
                    margin-bottom: 15px;
                    text-shadow: 0 0 15px rgba(255,51,68,0.6);
                    letter-spacing: 1px;
                }
                p {
                    color: #9ca3af;
                    font-size: 14px;
                    line-height: 1.6;
                }
                .code-err {
                    color: #555;
                    font-size: 11px;
                    margin-top: 25px;
                }
            </style>
        </head>
        <body>
            <div class="ban-box">
                <h1>[!] CRITICAL ERROR: ACCESS_DENIED</h1>
                <p>⚠️ تم رصد انتهاك أمني! لقد قام مسؤول النظام (STERIO) بحظر حسابك وسحب صلاحيات الدخول الخاصة بك نهائياً من منصة الحماية الخاصة بـ VORTAN TEAM.</p>
                <div class="code-err">STATUS_CODE: 403 // TRANSACTION_TERMINATED</div>
            </div>
        </body>`;
        
        // إيقاف تنفيذ باقي أكواد الجافا سكريبت في المتصفح تماماً
        throw new Error("🔒 Crucial Security Firewall: Banned user execution halted.");
    }
})();

/* =======================================================
   🎨 2️⃣ نظام الحقن التلقائي للألوان السيبرانية المخصصة
   ======================================================= */
(function() {
    const primaryColor = localStorage.getItem('--accent');
    const redColor = localStorage.getItem('--accent-red');
    const cyanColor = localStorage.getItem('--accent-cyan');
    
    if (primaryColor) document.documentElement.style.setProperty('--accent', primaryColor);
    if (redColor) document.documentElement.style.setProperty('--accent-red', redColor);
    if (cyanColor) document.documentElement.style.setProperty('--accent-cyan', cyanColor);
})();

/* =======================================================
   👥 3️⃣ عداد المستخدمين الوهمي الذكي (RANDOM USERS)
   ======================================================= */
const users = document.getElementById("users");
if (users) {
    let onlineUsers = Math.floor(Math.random() * 5000) + 1000;
    setInterval(() => {
        onlineUsers += Math.floor(Math.random() * 5);
        users.innerText = onlineUsers.toLocaleString();
    }, 2000);
}

/* =======================================================
   🌓 4️⃣ نظام وضع الإضاءة والثيم (THEME SYSTEM)
   ======================================================= */
function toggleTheme() {
    document.body.classList.toggle("light");
    if(document.body.classList.contains("light")){
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }
}
if(localStorage.getItem("theme") === "light"){
    document.body.classList.add("light");
}

/* =======================================================
   ⏳ 5️⃣ شاشة الانتظار والتحميل (LOADER)
   ======================================================= */
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if (loader) {
        loader.style.opacity = "0";
        setTimeout(() => {
            loader.style.display = "none";
        }, 500);
    }
});

/* =======================================================
   ✨ 6️⃣ خلفية الجزيئات الرقمية المتحركة (PARTICLES CANVAS)
   ======================================================= */
const canvas = document.getElementById("bg");
if (canvas) {
    const ctx = canvas.getContext("2d");
    
    function resizeCanvas(){
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const particles = [];
    for(let i = 0; i < 120; i++){
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 2 + 1,
            dx: (Math.random() - 0.5) * 0.8,
            dy: (Math.random() - 0.5) * 0.8
        });
    }

    function animate(){
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const currentAccent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || "#00ff88";

        particles.forEach(p => {
            ctx.beginPath();
            ctx.fillStyle = currentAccent; 
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();

            p.x += p.dx;
            p.y += p.dy;

            if(p.x < 0 || p.x > canvas.width) p.dx *= -1;
            if(p.y < 0 || p.y > canvas.height) p.dy *= -1;
        });
        requestAnimationFrame(animate);
    }
    animate();
}

/* =======================================================
   📟 7️⃣ تأثير سطر أوامر الـ Terminal المحاكي
   ======================================================= */
const terminal = document.querySelector(".terminal");
if (terminal) {
    setTimeout(() => { terminal.innerHTML += "<div>> DATABASE CONNECTED</div>"; }, 1000);
    setTimeout(() => { terminal.innerHTML += "<div>> AI MODULE LOADED</div>"; }, 2000);
    setTimeout(() => { terminal.innerHTML += "<div>> SYSTEM READY</div>"; }, 3000);
}