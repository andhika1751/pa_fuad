const quizData = [
    { q: "Apa lagu debut Ziva Magnolya?", a: ["Tak Sanggup Melupa", "Peri Cintaku", "Sisa Rasa", "Mata-Mata Harimu"], correct: 0 },
    { q: "Teknik vokal khas Ziva adalah?", a: ["Growl", "Riffs & Runs", "Screaming", "Whistle"], correct: 1 },
    { q: "Penyanyi duet Ziva di 'Terlukis Indah'?", a: ["Rizky Febian", "Arsy Widianto", "Rendy Pandugo", "Tulus"], correct: 0 },
    { q: "Lagu 'Peri Cintaku' daur ulang dari?", a: ["Marcell Siahaan", "Titi DJ", "Glenn Fredly", "Afgan"], correct: 0 },
    { q: "Posisi Ziva di Indonesian Idol S10?", a: ["Juara 1", "Juara 2", "Juara 3", "Juara 4"], correct: 2 }
];

// Acak pertanyaan agar tidak membosankan
quizData.sort(() => Math.random() - 0.5);

let currentQ = 0;
let score = 0;

function loadQuestion() {
    const qData = quizData[currentQ];
    document.getElementById("progress").style.width = `${(currentQ / quizData.length) * 100}%`;
    document.getElementById("question").innerText = qData.q;
    
    const optEl = document.getElementById("options");
    optEl.innerHTML = "";
    
    qData.a.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.innerText = opt;
        btn.onclick = () => selectAnswer(index);
        optEl.appendChild(btn);
    });
}

function selectAnswer(idx) {
    const buttons = document.querySelectorAll(".options-grid button");
    buttons.forEach(btn => btn.disabled = true);

    if (idx === quizData[currentQ].correct) {
        buttons[idx].classList.add("correct");
        score++;
    } else {
        buttons[idx].classList.add("wrong");
        buttons[quizData[currentQ].correct].classList.add("correct");
    }

    setTimeout(() => {
        currentQ++;
        if (currentQ < quizData.length) loadQuestion();
        else showResult();
    }, 1200);
}

function showResult() {
    document.querySelector(".quiz-card").innerHTML = `
        <h2 style="text-align:center">Skor Akhir: ${score}/${quizData.length}</h2>
        <button onclick="location.reload()" style="width:100%">Main Lagi</button>
    `;
}

loadQuestion();