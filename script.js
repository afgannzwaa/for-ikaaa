const WEBHOOK_URL = "https://discord.com/api/webhooks/1485979048617181297/GNSzTq9ulWI-YgLzXQsoJWcd-3B6cJ7WzbEKgiK2zBmrTG77R4kv5RV3puuXVL4-MxOr";
let textTimer = null;
let runawayActive = false;

function initiateApp() {
    const music = document.getElementById('bg-audio');
    music.play().catch(e => console.log("Interaction required"));
    document.getElementById('screen-gate').classList.add('hidden');
    document.getElementById('screen-main').classList.remove('hidden');
    runTypingEffect("maafin agan yahh kalo sering nyebelin.", "main-text", () => {
        document.getElementById('group-btn').classList.remove('hidden');
    });
}

function runTypingEffect(text, elementId, callback) {
    if (textTimer) clearInterval(textTimer);
    const targetEl = document.getElementById(elementId);
    const modalEl = document.getElementById('letter-modal');
    targetEl.innerHTML = "";
    let index = 0;
    textTimer = setInterval(() => {
        if (index < text.length) {
            targetEl.innerHTML += text.charAt(index);
            index++;
            if (elementId === 'letter-content') modalEl.scrollTop = modalEl.scrollHeight;
        } else {
            clearInterval(textTimer);
            if (callback) callback();
        }
    }, 50);
}

function handleNoClick() {
    if (!runawayActive) {
        document.getElementById('main-gif').src = "gif2.gif";
        document.getElementById('yes-btn').classList.add('hidden');
        document.getElementById('no-btn').classList.add('hidden');
        runTypingEffect("maafinn pliss:(", "main-text", () => {
            document.getElementById('retry-btn').classList.remove('hidden');
        });
    } else {
        moveButton();
    }
}

function activateRunawayMode() {
    runawayActive = true;
    document.getElementById('main-gif').src = "gif1.gif";
    document.getElementById('retry-btn').classList.add('hidden');
    document.getElementById('yes-btn').classList.remove('hidden');
    document.getElementById('no-btn').classList.remove('hidden');
    runTypingEffect("maafin agan yahh kalo sering nyebelin.");
    const noBtn = document.getElementById('no-btn');
    noBtn.addEventListener('mouseover', moveButton);
    noBtn.addEventListener('touchstart', moveButton);
}

function moveButton() {
    const btn = document.getElementById('no-btn');
    const x = Math.random() * (window.innerWidth - btn.offsetWidth - 50);
    const y = Math.random() * (window.innerHeight - btn.offsetHeight - 50);
    btn.style.position = 'fixed';
    btn.style.left = x + 'px';
    btn.style.top = y + 'px';
}

function handleYesClick() {
    document.getElementById('no-btn').removeEventListener('mouseover', moveButton);
    document.getElementById('group-btn').classList.add('hidden');
    document.getElementById('main-gif').src = "gif3.gif";
    runTypingEffect("makasihh udaa maapin agann.", "main-text", () => {
        setTimeout(() => {
            const card = document.getElementById('screen-main');
            card.style.opacity = '0';
            card.style.transform = 'scale(0.8) translateY(-50px)';
            setTimeout(triggerLetterModal, 600);
        }, 1500);
    });
}

function triggerLetterModal() {
    document.getElementById('screen-main').classList.add('hidden');
    const modal = document.getElementById('letter-modal');
    modal.style.display = 'block';
    setTimeout(() => {
        modal.classList.add('active');
        const suratCinta = "Halo Erika...\n\nmaaf ya kalo afgan bikin ika kesel atau bikin ika nggak nyaman. Afgan sadar kadang sikap Afgan emang kurang dewasa, tapi jujur nggak ada niat jahat sama sekali.\n\nAfgan tulis ini cuma mau Ikaa tahu kalau Afgan peduli banget sama Ikaa. Ikaa itu berharga buat Afgan, dan Afgan suka Ikaa yang jadi diri sendiri kayak gini. Afgan nggak mau kita jadi beda atau malah jauh cuma gara-gara masalah kecil. Makasih ya udah mau baca pesan ini sampai habis. Jangan marah lagi ya, Ikaa? :(";
        setTimeout(() => {
            runTypingEffect(suratCinta, "letter-content", () => {
                document.getElementById('next-btn').style.display = 'block';
                modal.scrollTop = modal.scrollHeight;
            });
        }, 1000);
    }, 100);
}

function finishJourney() {
    fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: "💖 Erika menuju Link Utama!" })
    }).finally(() => {
        window.location.href = "https://love.tsonit.com/eikaa";
    });
}
