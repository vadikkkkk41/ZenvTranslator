
const languages = [
    ["uk", "🇺🇦 Українська"],
    ["en", "🇬🇧 Англійська"],
    ["en-US", "🇺🇸 Американська англійська"],
    ["es", "🇪🇸 Іспанська"],
    ["fr", "🇫🇷 Французька"],
    ["it", "🇮🇹 Італійська"],
    ["de", "🇩🇪 Німецька"],
    ["pl", "🇵🇱 Польська"],
    ["ru", "🇷🇺 Російська"],
    ["bg", "🇧🇬 Болгарська"],
    ["ro", "🇷🇴 Румунська"],
    ["sv", "🇸🇪 Шведська"],
    ["no", "🇳🇴 Норвезька"],
    ["fi", "🇫🇮 Фінська"],
    ["el", "🇬🇷 Грецька"],
    ["pt", "🇵🇹 Португальська"],
    ["nl", "🇳🇱 Нідерландська"],
    ["cs", "🇨🇿 Чеська"],
    ["sk", "🇸🇰 Словацька"],
    ["hu", "🇭🇺 Угорська"],
    ["da", "🇩🇰 Данська"],
    ["is", "🇮🇸 Ісландська"],
    ["hr", "🇭🇷 Хорватська"],
    ["sr", "🇷🇸 Сербська"],
    ["sl", "🇸🇮 Словенська"],
    ["lt", "🇱🇹 Литовська"],
    ["lv", "🇱🇻 Латвійська"],
    ["et", "🇪🇪 Естонська"],
    ["ga", "🇮🇪 Ірландська"],
    ["sq", "🇦🇱 Албанська"],
    ["mk", "🇲🇰 Македонська"],
    ["mt", "🇲🇹 Мальтійська"],
    ["bs", "🇧🇦 Боснійська"],
    ["lb", "🇱🇺 Люксембурзька"],
    ["be", "🇧🇾 Білоруська"]
];

const sourceLang = document.getElementById("sourceLang");
const targetLang = document.getElementById("targetLang");
const sourceText = document.getElementById("sourceText");
const result = document.getElementById("result");
const status = document.getElementById("status");

languages.forEach(([code, name]) => {
    sourceLang.add(new Option(name, code));
    targetLang.add(new Option(name, code));
});

sourceLang.value = "uk";
targetLang.value = "en";

document.getElementById("swapBtn").addEventListener("click", () => {
    const oldSource = sourceLang.value;
    sourceLang.value = targetLang.value;
    targetLang.value = oldSource;

    const oldText = sourceText.value;
    sourceText.value = result.textContent;
    result.textContent = oldText || "Твій переклад з'явиться тут...";
});

document.getElementById("translateBtn").addEventListener("click", async () => {
    const text = sourceText.value.trim();

    if (!text) {
        status.textContent = "Спочатку введи текст!";
        return;
    }

    if (sourceLang.value === targetLang.value) {
        status.textContent = "Обери різні мови!";
        return;
    }

    status.textContent = "Перекладаємо...";
    result.textContent = "";

    try {
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang.value}|${targetLang.value}`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.responseStatus === 200) {
            result.textContent = data.responseData.translatedText;
            status.textContent = "Переклад завершено!";
        } else {
            status.textContent = "Не вдалося перекласти. Спробуй ще раз.";
        }
    } catch (error) {
        status.textContent = "Помилка з'єднання. Перевір інтернет.";
    }
});

document.getElementById("copyBtn").addEventListener("click", async () => {
    const translatedText = result.textContent;

    if (!translatedText || translatedText === "Твій переклад з'явиться тут...") {
        status.textContent = "Немає тексту для копіювання!";
        return;
    }

    try {
        await navigator.clipboard.writeText(translatedText);
        status.textContent = "Переклад скопійовано!";
    } catch (error) {
        status.textContent = "Не вдалося скопіювати текст.";
    }
});
