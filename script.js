// Preguntas del juego
const questions = [
  {
    question: "1. ¿Qué característica define al fijismo o creacionismo?",
    options: [
      "Las especies cambian constantemente",
      "Las especies fueron creadas y no cambian",
      "Las especies surgen tras mutaciones genéticas",
      "Las especies evolucionan por selección natural"
    ],
    correctIndex: 1 // B
  },
  {
    question: "2. ¿Qué explica el catastrofismo?",
    options: [
      "La evolución gradual de las especies",
      "La creación divina permanente",
      "Extinciones por catástrofes seguidas de nuevas creaciones",
      "La herencia de caracteres adquiridos"
    ],
    correctIndex: 2 // C
  },
  {
    question: "3. ¿Cuál fue la idea principal del lamarckismo?",
    options: [
      "La selección natural",
      "La mutación genética",
      "La inmutabilidad de las especies",
      "La herencia de caracteres adquiridos"
    ],
    correctIndex: 3 // D
  },
  {
    question: "4. Según Lamarck, ¿qué provoca la aparición de nuevos órganos?",
    options: [
      "Las mutaciones al azar",
      "La necesidad y el uso",
      "La selección natural",
      "La reproducción sexual"
    ],
    correctIndex: 1 // B
  },
  {
    question: "5. ¿Por qué la teoría de Lamarck se considera incorrecta hoy?",
    options: [
      "Porque negaba la evolución",
      "Porque no estudiaba animales",
      "Porque los caracteres adquiridos no se heredan genéticamente",
      "Porque rechazaba el ambiente"
    ],
    correctIndex: 2 // C
  },
  {
    question: "6. ¿Qué observó Darwin en las islas Galápagos que influyó en su teoría?",
    options: [
      "Animales idénticos en todas las islas",
      "13 especies distintas de pinzones adaptadas a su entorno",
      "Animales creados recientemente",
      "La falta de diversidad biológica"
    ],
    correctIndex: 1 // B
  },
  {
    question: "7. ¿Qué significa la selección natural?",
    options: [
      "Todos los individuos sobreviven",
      "Sobreviven y se reproducen los mejor adaptados",
      "El ambiente no influye",
      "Los organismos eligen cómo evolucionar"
    ],
    correctIndex: 1 // B
  },
  {
    question: "8. El caso de la mariposa del abedul demuestra que:",
    options: [
      "Las especies no cambian",
      "Las mutaciones desaparecen siempre",
      "El ambiente influye en la supervivencia",
      "Todas las mariposas son iguales"
    ],
    correctIndex: 2 // C
  },
  {
    question: "9. ¿Qué estudian las pruebas embriológicas de la evolución?",
    options: [
      "El tamaño de los fósiles",
      "El comportamiento animal",
      "El desarrollo embrionario y sus similitudes",
      "La distribución geográfica"
    ],
    correctIndex: 2 // C
  },
  {
    question: "10. ¿Cuándo dos individuos pertenecen a la misma especie?",
    options: [
      "Cuando se parecen físicamente",
      "Cuando viven en el mismo lugar",
      "Cuando pueden reproducirse y tener descendencia fértil",
      "Cuando tienen el mismo tamaño"
    ],
    correctIndex: 2 // C
  }
];

// Elementos del DOM
const landing = document.getElementById("landing");
const quiz = document.getElementById("quiz");
const startBtn = document.getElementById("startBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const progressText = document.getElementById("progressText");
const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");

const resultModal = document.getElementById("resultModal");
const resultScore = document.getElementById("resultScore");
const resultMessage = document.getElementById("resultMessage");
const resultRecommendation = document.getElementById("resultRecommendation");
const retryBtn = document.getElementById("retryBtn");
const homeBtn = document.getElementById("homeBtn");

let currentQuestionIndex = 0;
let userAnswers = new Array(questions.length).fill(null);

// Letras para las opciones
const optionLetters = ["A", "B", "C", "D"];

// Inicialización de eventos
startBtn.addEventListener("click", startGame);
prevBtn.addEventListener("click", goToPreviousQuestion);
nextBtn.addEventListener("click", handleNextClick);
retryBtn.addEventListener("click", resetGameAndStayInQuiz);
homeBtn.addEventListener("click", goHome);

// Función para iniciar el juego
function startGame() {
  landing.classList.add("hidden");
  quiz.classList.remove("hidden");
  currentQuestionIndex = 0;
  userAnswers = new Array(questions.length).fill(null);
  renderQuestion();
}

// Renderizar la pregunta actual
function renderQuestion() {
  const questionObj = questions[currentQuestionIndex];

  progressText.textContent = `Pregunta ${currentQuestionIndex + 1} de ${questions.length}`;
  questionText.textContent = questionObj.question;

  // Limpiar y crear opciones
  optionsContainer.innerHTML = "";

  questionObj.options.forEach((optionText, index) => {
    const button = document.createElement("button");
    button.classList.add("option-btn");
    button.type = "button";

    if (userAnswers[currentQuestionIndex] === index) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => selectOption(index));

    const letterSpan = document.createElement("span");
    letterSpan.classList.add("option-letter");
    letterSpan.textContent = optionLetters[index];

    const textSpan = document.createElement("span");
    textSpan.classList.add("option-text");
    textSpan.textContent = optionText;

    button.appendChild(letterSpan);
    button.appendChild(textSpan);

    optionsContainer.appendChild(button);
  });

  updateNavButtons();
}

// Seleccionar una opción
function selectOption(optionIndex) {
  userAnswers[currentQuestionIndex] = optionIndex;
  // Actualizar estilos visuales
  Array.from(optionsContainer.children).forEach((btn, idx) => {
    btn.classList.toggle("selected", idx === optionIndex);
  });
  updateNavButtons();
}

// Control de botones Anterior / Siguiente
function updateNavButtons() {
  prevBtn.disabled = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  nextBtn.textContent = isLastQuestion ? "Finalizar" : "Siguiente";

  // Deshabilitar avanzar si no se ha respondido
  const answered = userAnswers[currentQuestionIndex] !== null;
  nextBtn.disabled = !answered;
}

// Botón siguiente / finalizar
function handleNextClick() {
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  if (isLastQuestion) {
    showResults();
  } else {
    goToNextQuestion();
  }
}

function goToNextQuestion() {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    renderQuestion();
  }
}

function goToPreviousQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    renderQuestion();
  }
}

// Calcular y mostrar resultados en el modal
function showResults() {
  let score = 0;
  questions.forEach((q, index) => {
    if (userAnswers[index] === q.correctIndex) {
      score++;
    }
  });

  resultScore.textContent = `Calificación: ${score} / ${questions.length}`;

  let message = "";
  let recommendation = "";

  if (score >= 9) {
    message = "🌟 Excelente trabajo. Dominas muy bien las teorías evolutivas y comprendes el origen de la vida desde una perspectiva científica. ¡Sigue así!";
    recommendation = "Puedes profundizar en genética y evolución moderna.";
  } else if (score >= 7) {
    message = "👍 Muy buen desempeño. Tienes una buena comprensión general, aunque algunos conceptos pueden reforzarse.";
    recommendation = "Debes mejorar en: diferencias entre Lamarck y Darwin, y pruebas científicas de la evolución.";
  } else if (score >= 5) {
    message = "⚠️ Buen intento. Entiendes lo básico, pero necesitas repasar algunos temas clave.";
    recommendation = "Debes mejorar en: selección natural, neodarwinismo y concepto de especie.";
  } else {
    message = "❌ Necesitas reforzar el tema. Es recomendable revisar nuevamente el contenido antes de volver a intentar.";
    recommendation = "Debes mejorar en: teorías preevolutivas, lamarckismo y sus errores, y pruebas de la evolución.";
  }

  resultMessage.textContent = message;
  resultRecommendation.textContent = recommendation;

  resultModal.classList.remove("hidden");
}

// Reiniciar juego desde el modal (mantener vista de quiz)
function resetGameAndStayInQuiz() {
  resultModal.classList.add("hidden");
  currentQuestionIndex = 0;
  userAnswers = new Array(questions.length).fill(null);
  renderQuestion();
}

// Volver a la landing
function goHome() {
  resultModal.classList.add("hidden");
  quiz.classList.add("hidden");
  landing.classList.remove("hidden");
}
