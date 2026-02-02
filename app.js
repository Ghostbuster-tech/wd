const toast = document.getElementById("toast");
function showToast(msg){ 
  if(!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),2000);
}

let currentUser = localStorage.getItem("brew_user");
let points = parseInt(localStorage.getItem("brew_points")) || 0;

if(document.getElementById("teaFeed")){
    const feed = document.getElementById("teaFeed");
    const qrModal = document.getElementById("qrModal");
    const qrCodeContainer = document.getElementById("qrCode");

    let teas = JSON.parse(localStorage.getItem("teas")) || [];
    let votes = JSON.parse(localStorage.getItem("daily_votes")) || {};

    function save(){ 
        localStorage.setItem("teas", JSON.stringify(teas));
        localStorage.setItem("daily_votes", JSON.stringify(votes));
        localStorage.setItem("brew_points", points);
    }

    function renderFeed(){
        feed.innerHTML = "";
        teas.sort((a,b)=>b.score-a.score).forEach(t=>{
            const card = document.createElement("div");
            card.className="card";
            card.innerHTML = `
                <div class="meta">${t.category} • @${t.user}</div>
                <p>${t.text}</p>
                <div class="reactions">
                  <span class="heat">${"🔥".repeat(Math.min(5,Math.floor(t.score/5)+1))}</span>
                  <button onclick="vote(${t.id})" class="vote-btn">🔥 ${t.score}</button>
                </div>
            `;
            feed.appendChild(card);
        });
    }

    window.vote = id => {
        votes[currentUser] = votes[currentUser] || {count:0};
        if(votes[currentUser].count>=3){ showToast("⚠️ Daily limit: 3 votes"); return; }
        const tea = teas.find(t=>t.id===id);
        if(!tea) return;
        tea.score++;
        votes[currentUser].count++;
        points++;
        save();
        renderFeed();
    };

    renderFeed();

    // Tab navigation
    document.querySelectorAll(".nav-btn").forEach(btn=>{
        btn.onclick = ()=>{
            document.querySelectorAll(".nav-btn").forEach(b=>b.classList.remove("active"));
            btn.classList.add("active");
            document.querySelectorAll(".tab").forEach(t=>t.classList.remove("active"));
            document.getElementById(btn.dataset.tab).classList.add("active");
        }
    });

    document.getElementById("newTeaBtn").onclick = ()=>window.location.href="post.html";
    document.getElementById("logoutBtn").onclick = ()=>{
        localStorage.removeItem("brew_user");
        window.location.href="login.html";
    };
    document.getElementById("themeToggle").onclick = ()=>document.body.classList.toggle("light");

    document.getElementById("userBadge").textContent = `👤 ${currentUser} • Points: ${points}`;
}
