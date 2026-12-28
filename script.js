const form = document.querySelector("#digestForm");
const resultBox = document.querySelector("#result");

form.addEventListener("submit", function (event) {
    event.preventDefault(); 

    const email = document.querySelector("#digestEmail").value.trim();
    const site = document.querySelector("#companySite").value.trim();
    const freq = document.querySelector('input[name="freq"]:checked');
    const agree = document.querySelector("#digestAgree").checked;

    document.querySelectorAll(".error").forEach(el => el.textContent = "");
    let isValid = true;


    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.querySelector("#emailError").textContent = "Введите корректный E-mail";
        isValid = false;
    }

    if (!site.startsWith("http://") && !site.startsWith("https://")) {
        document.querySelector("#siteError").textContent = "Сайт должен начинаться с http:// или https://";
        isValid = false;
    }

    if (!freq) {
        document.querySelector("#freqError").textContent = "Выберите частоту рассылки";
        isValid = false;
    }

    if (!agree) {
        document.querySelector("#agreeError").textContent = "Поставьте галочку согласия";
        isValid = false;
    }

    if (!isValid) return;

    alert(`Подписка оформлена!\nПочта: ${email}\nСайт: ${site}\nЧастота: ${freq.value}`);

    resultBox.style.display = "block";
    resultBox.innerHTML = `
        <p><strong>Данные получены:</strong></p>
        <p>E-mail: ${email}</p>
        <p>Сайт: ${site}</p>
        <p>Периодичность: ${freq.value}</p>
    `;

    form.reset();
});
