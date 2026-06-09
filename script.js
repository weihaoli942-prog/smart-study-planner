let subjects = [];


function addSubject() {

  const subjectName = document.getElementById("subject").value;

  const difficulty = parseInt(document.getElementById("difficulty").value);

  const examDate = document.getElementById("examDate").value;

  const hours = parseFloat(document.getElementById("hours").value);


  if (subjectName === "" || examDate === "" || isNaN(hours) || hours <= 0) {

    alert("Please fill in all fields correctly.");

    return;

  }


  const subject = {

    name: subjectName,

    difficulty: difficulty,

    examDate: examDate,

    hours: hours

  };


  subjects.push(subject);

  displaySubjects();


  document.getElementById("subject").value = "";

  document.getElementById("examDate").value = "";

  document.getElementById("hours").value = "";

}


function displaySubjects() {

  const subjectList = document.getElementById("subjectList");

  subjectList.innerHTML = "";


  subjects.forEach(function(subject) {

    const listItem = document.createElement("li");


    let difficultyText = "";


    if (subject.difficulty === 1) {

      difficultyText = "Easy";

    } else if (subject.difficulty === 2) {

      difficultyText = "Medium";

    } else {

      difficultyText = "Hard";

    }


    listItem.textContent = subject.name + " | Difficulty: " + difficultyText + " | Exam Date: " + subject.examDate;

    subjectList.appendChild(listItem);

  });

}


function generatePlan() {

  const planResult = document.getElementById("planResult");

  planResult.innerHTML = "";


  if (subjects.length === 0) {

    alert("Please add at least one subject.");

    return;

  }


  const today = new Date();


  subjects.forEach(function(subject) {

    const exam = new Date(subject.examDate);

    const timeDifference = exam - today;

    const daysLeft = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));


    let urgencyScore = 1;


    if (daysLeft <= 3) {

      urgencyScore = 3;

    } else if (daysLeft <= 7) {

      urgencyScore = 2;

    } else {

      urgencyScore = 1;

    }


    subject.daysLeft = daysLeft;

    subject.urgencyScore = urgencyScore;

    subject.priorityScore = subject.difficulty + urgencyScore;

  });


  subjects.sort(function(a, b) {

    return b.priorityScore - a.priorityScore;

  });


  subjects.forEach(function(subject, index) {

    const card = document.createElement("div");

    card.className = "study-card";


    card.innerHTML = `

      <h3>Priority ${index + 1}: ${subject.name}</h3>

      <p>Days left before exam: ${subject.daysLeft}</p>

      <p>Difficulty Score: ${subject.difficulty}</p>

      <p>Urgency Score: ${subject.urgencyScore}</p>

      <p>Total Priority Score: ${subject.priorityScore}</p>

      <p>Recommended study time: ${subject.hours} hour(s) per day</p>

    `;


    planResult.appendChild(card);

  });

}

