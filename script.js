const materials = [
  {
    icon: "✦", title: "Akidah dan Keimanan",
    description: "Mengenal dasar keyakinan seorang muslim dan rukun iman.",
    body: `<p>Akidah adalah keyakinan dasar dalam Islam yang tertanam dalam hati. Akidah menjadi landasan bagi seorang muslim dalam menjalani kehidupan dan beribadah kepada Allah SWT.</p><p><strong>Enam rukun iman:</strong></p><ol><li>Iman kepada Allah SWT.</li><li>Iman kepada malaikat.</li><li>Iman kepada kitab-kitab Allah.</li><li>Iman kepada rasul-rasul Allah.</li><li>Iman kepada hari akhir.</li><li>Iman kepada qada dan qadar.</li></ol><p>Memahami akidah diharapkan membentuk pribadi yang beriman, bertanggung jawab, dan berperilaku baik.</p>`
  },
  {
    icon: "♡", title: "Akhlak dalam Islam",
    description: "Memahami perilaku terpuji terhadap Allah dan sesama manusia.",
    body: `<p>Akhlak merupakan perilaku atau budi pekerti yang tercermin dalam kehidupan sehari-hari. Islam mengajarkan umatnya untuk menjaga hubungan baik dengan Allah, sesama manusia, dan lingkungan.</p><p><strong>Contoh akhlak terpuji:</strong></p><ul><li>Jujur dalam perkataan dan perbuatan.</li><li>Amanah ketika diberi tanggung jawab.</li><li>Menghormati orang tua, dosen, dan sesama.</li><li>Menjaga sopan santun, termasuk di media sosial.</li></ul><p>Akhlak yang baik perlu diwujudkan melalui tindakan nyata, bukan hanya pengetahuan.</p>`
  },
  {
    icon: "☼", title: "Ibadah dan Fikih",
    description: "Mempelajari pengertian ibadah dan dasar pelaksanaannya.",
    body: `<p>Ibadah adalah bentuk penghambaan dan ketaatan manusia kepada Allah SWT. Ibadah mencakup amalan yang telah ditentukan tata caranya maupun perbuatan baik yang dilakukan dengan niat yang benar.</p><p><strong>Contoh ibadah utama:</strong></p><ul><li>Salat sebagai kewajiban harian umat Islam.</li><li>Puasa Ramadan.</li><li>Zakat untuk membantu pihak yang berhak menerima.</li><li>Haji bagi yang memenuhi syarat kemampuan.</li></ul><p>Fikih mempelajari hukum-hukum praktis dalam menjalankan ibadah dan kehidupan sehari-hari.</p>`
  },
  {
    icon: "▤", title: "Al-Qur'an dan Hadis",
    description: "Mengenal sumber utama ajaran Islam dan fungsinya.",
    body: `<p>Al-Qur'an merupakan kitab suci umat Islam yang diyakini sebagai wahyu Allah SWT kepada Nabi Muhammad SAW. Hadis adalah segala sesuatu yang disandarkan kepada Nabi Muhammad SAW, meliputi perkataan, perbuatan, dan persetujuan beliau.</p><p>Keduanya menjadi pedoman penting dalam memahami dan menjalankan ajaran Islam. Saat mempelajari ayat atau hadis, perhatikan teks, terjemahan, konteks, dan penjelasan dari sumber tepercaya.</p>`
  },
  {
    icon: "⌘", title: "Islam dan Teknologi",
    description: "Menerapkan nilai Islam dalam perkembangan teknologi modern.",
    body: `<p>Teknologi dapat membantu manusia belajar, berkomunikasi, dan menyelesaikan pekerjaan. Dalam perspektif Islam, pemanfaatan teknologi perlu memperhatikan tanggung jawab, kejujuran, kemaslahatan, dan dampaknya bagi orang lain.</p><p><strong>Contoh penerapan nilai Islam:</strong></p><ul><li>Memeriksa kebenaran informasi sebelum membagikannya.</li><li>Menghormati privasi dan hak cipta.</li><li>Menggunakan teknologi untuk kegiatan yang bermanfaat.</li><li>Menghindari perundungan dan ujaran kebencian di ruang digital.</li></ul><p>Teknologi sebaiknya menjadi sarana kebaikan, bukan alasan untuk mengabaikan etika.</p>`
  }
  {
    q: "Apa yang dimaksud dengan tauhid dalam ajaran Islam?",
    a: [
        "Meyakini adanya banyak Tuhan",
        "Meyakini Allah SWT Maha Esa",
        "Mempercayai kekuatan alam",
        "Menyembah selain Allah"
    ],
    correct: 1,
    explain: "Tauhid adalah keyakinan bahwa Allah SWT Maha Esa dan tidak memiliki sekutu."
},

{
    q: "Surah apakah yang menjelaskan bahwa Allah Maha Esa?",
    a: [
        "Al-Fatihah",
        "Al-Falaq",
        "Al-Ikhlas",
        "An-Nas"
    ],
    correct: 2,
    explain: "Surah Al-Ikhlas ayat 1 menjelaskan bahwa Allah adalah Tuhan Yang Maha Esa."
},

{
    q: "Apa arti sifat Wujud bagi Allah SWT?",
    a: [
        "Allah Maha Kekal",
        "Allah Maha Mengetahui",
        "Allah Maha Kuasa",
        "Allah itu Ada"
    ],
    correct: 3,
    explain: "Wujud berarti Allah SWT memiliki sifat ada."
},

{
    q: "Siapakah yang menciptakan seluruh alam semesta menurut Islam?",
    a: [
        "Manusia",
        "Malaikat",
        "Allah SWT",
        "Makhluk hidup"
    ],
    correct: 2,
    explain: "Allah SWT adalah pencipta seluruh alam semesta beserta isinya."
},

{
    q: "Apa bentuk tanggung jawab manusia sebagai makhluk ciptaan Allah?",
    a: [
        "Beribadah dan berbuat baik",
        "Mengabaikan kewajiban",
        "Merusak lingkungan",
        "Bersikap sombong"
    ],
    correct: 0,
    explain: "Manusia bertanggung jawab untuk beribadah kepada Allah dan menjalankan kebaikan."
},
];

const questions = [
  { q: "Berapa jumlah rukun iman dalam ajaran Islam?", a: ["Lima", "Enam", "Tujuh", "Delapan"], correct: 1, explain: "Rukun iman berjumlah enam, mulai dari iman kepada Allah hingga iman kepada qada dan qadar." },
  { q: "Apa yang dimaksud dengan akhlak dalam Islam?", a: ["Ilmu menghitung harta", "Aturan perdagangan saja", "Perilaku atau budi pekerti", "Sejarah kerajaan Islam"], correct: 2, explain: "Akhlak berkaitan dengan perilaku dan budi pekerti yang tercermin dalam kehidupan." },
  { q: "Kitab suci umat Islam adalah ...", a: ["Al-Qur'an", "Zabur", "Taurat", "Injil"], correct: 0, explain: "Al-Qur'an adalah kitab suci umat Islam yang diwahyukan kepada Nabi Muhammad SAW." },
  { q: "Sikap yang tepat sebelum membagikan berita di internet adalah ...", a: ["Langsung menyebarkannya", "Memeriksa kebenaran informasi", "Mengubah isi berita", "Mengabaikan sumbernya"], correct: 1, explain: "Memeriksa informasi membantu menghindari penyebaran berita yang keliru atau merugikan." },
  { q: "Ibadah puasa wajib bagi umat Islam dilaksanakan pada bulan ...", a: ["Muharam", "Safar", "Rajab", "Ramadan"], correct: 3, explain: "Puasa wajib bagi umat Islam dilaksanakan pada bulan Ramadan." }
];

const materialGrid = document.getElementById("materialGrid");
materials.forEach((item, index) => {
  const card = document.createElement("article");
  card.className = "material-card";
  card.innerHTML = `<div class="material-icon">${item.icon}</div><h3>${item.title}</h3><p>${item.description}</p><button class="text-link" type="button">Pelajari materi →</button>`;
  card.querySelector("button").addEventListener("click", () => showMaterial(index));
  materialGrid.appendChild(card);
});

function showMaterial(index) {
  const item = materials[index];
  document.getElementById("detailTitle").textContent = item.title;
  document.getElementById("detailBody").innerHTML = item.body;
  const panel = document.getElementById("materialDetail");
  panel.hidden = false;
  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
document.getElementById("closeDetail").addEventListener("click", () => {
  document.getElementById("materialDetail").hidden = true;
});

let current = 0;
let score = 0;
let answered = false;
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextQuestion");

function renderQuestion() {
  answered = false;
  const item = questions[current];
  document.getElementById("questionCounter").textContent = `Pertanyaan ${current + 1} dari ${questions.length}`;
  const percent = Math.round(((current + 1) / questions.length) * 100);
  document.getElementById("quizPercent").textContent = `${percent}%`;
  document.getElementById("progressBar").style.width = `${percent}%`;
  questionText.textContent = item.q;
  answerOptions.innerHTML = "";
  feedback.textContent = "";
  feedback.className = "feedback";
  nextButton.disabled = true;
  nextButton.textContent = current === questions.length - 1 ? "Lihat Hasil →" : "Jawaban Selanjutnya →";

  item.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-option";
    button.textContent = `${String.fromCharCode(65 + index)}. ${answer}`;
    button.addEventListener("click", () => chooseAnswer(index));
    answerOptions.appendChild(button);
  });
}

function chooseAnswer(index) {
  if (answered) return;
  answered = true;
  const item = questions[current];
  const buttons = [...answerOptions.querySelectorAll("button")];
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === item.correct) button.classList.add("correct");
    if (i === index && i !== item.correct) button.classList.add("wrong");
  });
  if (index === item.correct) {
    score++;
    feedback.textContent = `Benar! ${item.explain}`;
    feedback.classList.add("good");
  } else {
    feedback.textContent = `Belum tepat. ${item.explain}`;
    feedback.classList.add("bad");
  }
  nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
  if (!answered) return;
  if (current < questions.length - 1) {
    current++;
    renderQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quizContent").hidden = true;
  document.getElementById("quizResult").hidden = false;
  document.getElementById("resultScore").textContent = `${score * 20}/100`;
  document.getElementById("resultMessage").textContent =
    score === 5 ? "Hebat! Semua jawabanmu benar." :
    score >= 3 ? "Bagus! Terus tingkatkan pemahamanmu." :
    "Tetap semangat. Pelajari kembali materi dan coba lagi.";
  document.getElementById("resultBreakdown").textContent =
    `Jawaban benar: ${score} • Jawaban salah: ${questions.length - score}`;
}

document.getElementById("restartQuiz").addEventListener("click", () => {
  current = 0;
  score = 0;
  document.getElementById("quizContent").hidden = false;
  document.getElementById("quizResult").hidden = true;
  renderQuestion();
});

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
menuToggle.addEventListener("click", () => navMenu.classList.toggle("open"));
navMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navMenu.classList.remove("open"));
});

document.getElementById("year").textContent = new Date().getFullYear();
renderQuestion();
