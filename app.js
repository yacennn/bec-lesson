const deck = document.getElementById("deck");
const dots = document.getElementById("dots");
let current = 0;
let speaking = 0;
let player;

function create(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function button(text, onClick, className) {
  const btn = create("button", className, text);
  btn.addEventListener("click", function () {
    onClick(btn);
  });
  return btn;
}

function mix(list) {
  return [...list].sort(function () {
    return Math.random() - 0.5;
  });
}

function speak(text, onEnd) {
  speechSynthesis.cancel();
  const voice = new SpeechSynthesisUtterance(text);
  voice.lang = "en-US";
  voice.rate = 0.9;
  if (onEnd) voice.onend = onEnd;
  speechSynthesis.speak(voice);
}

function showWrong(element) {
  element.classList.add("no");
  setTimeout(function () {
    element.classList.remove("no");
  }, 500);
}

function createQuestion(question, onCorrect) {
  const card = create("div", "card");
  const row = create("div", "row");
  card.append(create("h3", "", question.q), row);

  question.o.forEach(function (option, index) {
    row.append(
      button(option, function (btn) {
        if (index !== question.a) {
          showWrong(btn);
          return;
        }
        btn.classList.add("ok");
        row.querySelectorAll("button").forEach(function (b) {
          b.disabled = true;
        });
        if (onCorrect) setTimeout(onCorrect, 800);
      })
    );
  });
  return card;
}

function coverSlide(slide) {
  const picture = create("div", "plate", "🍽️");
  slide.append(
    picture,
    create("p", "", "A2 Advanced, Unit 4: Common Complaints. Lesson 2"),
    create("h1", "", "Restaurant Complaints")
  );
}

function matchingSlide(slide) {
  const message = create("p", "", "Choose a complaint, then its response.");
  const grid = create("div", "grid");
  const left = create("div", "col");
  const right = create("div", "col");
  let selected = null;
  let selectedIndex = -1;
  let score = 0;

  PAIRS.forEach(function (pair, index) {
    left.append(
      button(pair[0], function (btn) {
        if (selected) selected.classList.remove("pick");
        selected = btn;
        selectedIndex = index;
        btn.classList.add("pick");
      })
    );
  });

  mix(PAIRS).forEach(function (pair) {
    right.append(
      button(pair[1], function (btn) {
        if (!selected) return;
        if (PAIRS.indexOf(pair) !== selectedIndex) {
          showWrong(btn);
          return;
        }
        selected.classList.remove("pick");
        selected.classList.add("ok");
        btn.classList.add("ok");
        selected.disabled = true;
        btn.disabled = true;
        selected = null;
        score++;
        message.textContent = score + " of " + PAIRS.length + " matched";
      })
    );
  });

  grid.append(left, right);
  slide.append(message, grid);
}

function videoSlide(slide) {
  const questionBox = create("div");
  const asked = [];

  function ask(question, resume) {
    asked.push(question);
    const card = createQuestion(question, function () {
      card.remove();
      resume();
    });
    card.classList.add("popup");
    questionBox.append(card);
  }

  if (VIDEO_ID) {
    const holder = create("div");
    holder.id = "yt";
    const script = create("script");
    script.src = "https://www.youtube.com/iframe_api";
    window.onYouTubeIframeAPIReady = function () {
      player = new YT.Player("yt", { videoId: VIDEO_ID });
    };
    document.head.append(script);
    slide.append(holder, questionBox);

    setInterval(function () {
      if (!player || !player.getPlayerState || player.getPlayerState() !== 1) return;
      if (questionBox.children.length > 0) return;
      const next = QUIZ.find(function (q) {
        return !asked.includes(q) && player.getCurrentTime() >= q.time;
      });
      if (next) {
        player.pauseVideo();
        ask(next, function () {
          player.playVideo();
        });
      }
    }, 500);
    return;
  }

  const talk = create("div", "talk");
  let line = 0;

  TALK.forEach(function (item) {
    talk.append(create("p", "", item[0] + ": " + item[1]));
  });

  function playLine() {
    if (line >= TALK.length) {
      line = 0;
      return;
    }
    const id = ++speaking;
    const lines = talk.querySelectorAll("p");
    lines.forEach(function (p) {
      p.classList.remove("on");
    });
    lines[line].classList.add("on");
    lines[line].scrollIntoView({ block: "nearest" });

    speak(TALK[line][1], function () {
      if (id !== speaking) return;
      const next = QUIZ.find(function (q) {
        return q.after === line && !asked.includes(q);
      });
      line++;
      if (next) ask(next, playLine);
      else playLine();
    });
  }

  const playButton = button(
    "Play conversation",
    function () {
      if (questionBox.children.length === 0) playLine();
    },
    "main"
  );
  slide.append(playButton, questionBox, talk);
}

function reviewSlide(slide) {
  const grid = create("div", "grid");
  QUIZ.forEach(function (question) {
    grid.append(createQuestion(question));
  });
  slide.append(grid);
}

function vocabularySlide(slide) {
  const grid = create("div", "grid");
  VOCAB.forEach(function ([image, word, meaning]) {
    const card = create("div", "card");
    const listen = button("🔊 Listen", function () {
      speak(word + ". " + meaning);
    });
    card.append(
      create("div", "art", image),
      create("h3", "", word),
      create("p", "", meaning),
      listen
    );
    grid.append(card);
  });
  slide.append(grid);
}

function phrasesSlide(slide) {
  const grid = create("div", "grid");
  Object.keys(PHRASES).forEach(function (title) {
    const card = create("div", "card col");
    card.append(create("h3", "", title));
    PHRASES[title].forEach(function (phrase) {
      card.append(
        button("🔊 " + phrase, function () {
          speak(phrase);
        })
      );
    });
    grid.append(card);
  });
  slide.append(grid);
}

function orderSlide(slide) {
  const box = create("div");
  let number = 0;

  function showSentence() {
    box.innerHTML = "";
    if (number === SENTENCES.length) {
      const again = button("Play again", function () {
        number = 0;
        showSentence();
      });
      box.append(create("h3", "", "You built all the sentences!"), again);
      return;
    }

    const sentence = SENTENCES[number];
    const answer = create("div", "row line");
    const words = create("div", "row");

    mix(sentence.split(" ")).forEach(function (word) {
      words.append(
        button(word, function (btn) {
          if (btn.parentElement === words) answer.append(btn);
          else words.append(btn);
        })
      );
    });

    const check = button(
      "Check sentence",
      function (btn) {
        const result = Array.from(answer.children)
          .map(function (b) {
            return b.textContent;
          })
          .join(" ");
        if (result !== sentence) {
          showWrong(answer);
          return;
        }
        answer.classList.add("ok");
        btn.disabled = true;
        speak(result);
        setTimeout(function () {
          number++;
          showSentence();
        }, 1200);
      },
      "main"
    );

    const info = "Sentence " + (number + 1) + " of " + SENTENCES.length;
    box.append(create("p", "", info), answer, words, create("p"), check);
  }

  showSentence();
  slide.append(box);
}

const slides = [
  { title: "", build: coverSlide },
  { title: "Warm-up: neighbour complaints", build: matchingSlide },
  { title: "Watch, listen and answer", build: videoSlide },
  { title: "Check your understanding", build: reviewSlide },
  { title: "New vocabulary", build: vocabularySlide },
  { title: "Apologies in a restaurant", build: phrasesSlide },
  { title: "Put the words in order", build: orderSlide },
];

const sections = slides.map(function (item, index) {
  const section = create("section", index === 0 ? "cover" : "");
  if (item.title) section.append(create("h2", "", item.title));
  item.build(section);
  deck.append(section);
  const dot = button("", function () {
    showSlide(index);
  });
  dot.setAttribute("aria-label", "Slide " + (index + 1));
  dots.append(dot);
  return section;
});

function showSlide(index) {
  if (index < 0 || index >= slides.length) return;
  current = index;
  speaking++;
  speechSynthesis.cancel();
  if (player && player.pauseVideo) player.pauseVideo();

  sections.forEach(function (section, i) {
    section.hidden = i !== current;
    dots.children[i].toggleAttribute("aria-current", i === current);
  });

  document.getElementById("count").textContent = current + 1 + " / " + slides.length;
  document.getElementById("bar").value = current + 1;
  document.getElementById("prev").disabled = current === 0;
  document.getElementById("next").disabled = current === slides.length - 1;
  deck.scrollTop = 0;
}

document.getElementById("prev").addEventListener("click", function () {
  showSlide(current - 1);
});
document.getElementById("next").addEventListener("click", function () {
  showSlide(current + 1);
});
document.getElementById("full").addEventListener("click", function () {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen();
});
document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowRight") showSlide(current + 1);
  if (event.key === "ArrowLeft") showSlide(current - 1);
});

showSlide(0);
