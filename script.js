// Typing Effect

const typingText =
document.querySelector(".typing-text");

const words = [

  "Build Your Dream Career 🚀",

  "Become Your Best Version 💜",

  "Create Your AI Future ✨"

];

let wordIndex = 0;
let letterIndex = 0;

function typeEffect(){

  if(letterIndex < words[wordIndex].length){

    typingText.textContent +=
    words[wordIndex][letterIndex];

    letterIndex++;

    setTimeout(typeEffect,80);

  }

  else{

    setTimeout(eraseEffect,1500);

  }

}

function eraseEffect(){

  if(letterIndex > 0){

    typingText.textContent =
    words[wordIndex].substring(
      0,
      letterIndex - 1
    );

    letterIndex--;

    setTimeout(eraseEffect,40);

  }

  else{

    wordIndex++;

    if(wordIndex >= words.length){

      wordIndex = 0;

    }

    setTimeout(typeEffect,300);

  }

}

typeEffect();

/* Popup Tabs */

function openTab(id){

  document.getElementById(id)
  .style.display = "flex";

}

function closeTab(id){

  document.getElementById(id)
  .style.display = "none";

}

window.onclick = function(e){

  const tabs =
  document.querySelectorAll(".popup-tab");

  tabs.forEach(tab => {

    if(e.target === tab){

      tab.style.display = "none";

    }

  });

};

/* Personality Data */

const personalities = {

  creative: {

    title:"Creative Thinker",

    strengths:
    "Creativity, imagination, storytelling",

    careers:
    "Designer, Content Creator, Writer"

  },

  leader: {

    title:"Strategic Leader",

    strengths:
    "Leadership, planning, confidence",

    careers:
    "CEO, Startup Founder, Manager"

  },

  builder: {

    title:"Visionary Builder",

    strengths:
    "Execution, innovation, problem solving",

    careers:
    "Entrepreneur, Product Builder"

  },

  artist: {

    title:"Digital Artist",

    strengths:
    "Visual design, creativity, branding",

    careers:
    "Animator, Illustrator, UI Designer"

  },

  innovator: {

    title:"Tech Innovator",

    strengths:
    "Coding, AI, futuristic thinking",

    careers:
    "AI Engineer, Developer"

  }

};

const personalityCards =
document.querySelectorAll(
  ".personality-card"
);

const resultCard =
document.getElementById("resultCard");

personalityCards.forEach(card => {

  card.addEventListener("click",() => {

    const type = card.dataset.type;

    const data = personalities[type];

    resultCard.innerHTML = `

      <h2>${data.title}</h2>

      <br>

      <p>
        <strong>Strengths:</strong>
        ${data.strengths}
      </p>

      <br>

      <p>
        <strong>Career Paths:</strong>
        ${data.careers}
      </p>

    `;

  });

});

/* Career Cards */

const careers = [

  {

    name:"AI Engineer",

    desc:
    "Build futuristic AI systems and smart tools.",

    skills:
    "Python, Machine Learning, AI",

    progress:"92%"

  },

  {

    name:"UI/UX Designer",

    desc:
    "Create aesthetic digital experiences.",

    skills:
    "Figma, Creativity, UI Design",

    progress:"88%"

  },

  {

    name:"Startup Founder",

    desc:
    "Launch innovative startup ideas.",

    skills:
    "Leadership, Branding",

    progress:"80%"

  },

  {

    name:"App Developer",

    desc:
    "Build modern mobile applications.",

    skills:
    "JavaScript, Flutter",

    progress:"86%"

  },

  {

    name:"Cybersecurity Specialist",

    desc:
    "Protect systems and digital data.",

    skills:
    "Networking, Security",

    progress:"74%"

  },

  {

    name:"Data Scientist",

    desc:
    "Analyze and visualize powerful data.",

    skills:
    "Python, Analytics",

    progress:"90%"

  }

];

const careerContainer =
document.getElementById(
  "careerContainer"
);

careers.forEach(career => {

  careerContainer.innerHTML += `

    <div class="career-card">

      <h2>${career.name}</h2>

      <br>

      <p>${career.desc}</p>

      <br>

      <p>
        <strong>Skills:</strong>
        ${career.skills}
      </p>

      <div class="skill-bar">

        <div
          class="skill-progress"
          style="width:${career.progress}"
        ></div>

      </div>

    </div>

  `;

});

/* Pomodoro */

let time = 1500;

let timer;

function updateTimer(){

  let minutes =
  Math.floor(time / 60);

  let seconds =
  time % 60;

  seconds =
  seconds < 10
  ? "0" + seconds
  : seconds;

  document.getElementById("timer")
  .innerHTML =
  `${minutes}:${seconds}`;

}

function startTimer(){

  clearInterval(timer);

  timer = setInterval(() => {

    if(time > 0){

      time--;

      updateTimer();

    }

  },1000);

}

function resetTimer(){

  clearInterval(timer);

  time = 1500;

  updateTimer();

}

updateTimer();

/* Task Manager */

const taskInput =
document.getElementById(
  "taskInput"
);

const taskList =
document.getElementById(
  "taskList"
);

let tasks =
JSON.parse(
  localStorage.getItem("tasks")
) || [];

function saveTasks(){

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );

}

function renderTasks(){

  taskList.innerHTML = "";

  tasks.forEach((task,index) => {

    taskList.innerHTML += `

      <li>

        ${task}

        <button
          onclick="deleteTask(${index})"
        >
          ❌
        </button>

      </li>

    `;

  });

}

function addTask(){

  if(taskInput.value.trim() === "")
  return;

  tasks.push(taskInput.value);

  saveTasks();

  renderTasks();

  taskInput.value = "";

}

function deleteTask(index){

  tasks.splice(index,1);

  saveTasks();

  renderTasks();

}

renderTasks();