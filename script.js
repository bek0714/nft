// Bu yerda sahifadagi interaktiv qismlar (masalan Taymer) uchun kod yozamiz.

document.addEventListener("DOMContentLoaded", () => {
    // 7-chi bo'limdagi (Mashrooms Banner) teskari sanoq taymeri
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");

    // Sanoq uchun boshlang'ich vaqtni o'rnatamiz (masalan, 59 soat, 59 minut, 59 sekund)
    let totalSeconds = (59 * 3600) + (59 * 60) + 59;

    function updateTimer() {
        if (totalSeconds <= 0) return; // Vaqt tugasa to'xtaydi

        totalSeconds--;

        // Soat, minut va sekundni hisoblash
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;

        // Ekranga yozish (agar raqam 10 dan kichik bo'lsa oldiga 0 qoyish)
        hoursEl.innerText = h < 10 ? '0' + h : h;
        minutesEl.innerText = m < 10 ? '0' + m : m;
        secondsEl.innerText = s < 10 ? '0' + s : s;
    }

    // Har 1 soniyada(1000ms) taymerni yangilash
    setInterval(updateTimer, 1000);
});