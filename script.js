let goals = JSON.parse(localStorage.getItem("goals")) || [];

showGoals();

function correctGrammar(text){

  return text.charAt(0).toUpperCase() +
         text.slice(1);
}

function getCategory(goal){

  goal = goal.toLowerCase();

  if(goal.includes("learn")){
    return "Learning";
  }

  else if(goal.includes("gym")){
    return "Health";
  }

  else{
    return "General";
  }
}

function getPriority(text){

   text = text.toLowerCase();

   if(
      text.includes("urgent")
      ||
      text.includes("exam")
      ||
      text.includes("month")
   ){

      return "High";
   }

   else if(
      text.includes("learn")
      ||
      text.includes("study")
   ){

      return "Medium";
   }

   else{

      return "Low";
   }
}

function generateSteps(category){

  if(category === "Learning"){
    return [
      "Learn basics",
      "Practice daily",
      "Build projects"
    ];
  }

  else if(category === "Health"){
    return [
      "Exercise daily",
      "Eat healthy food"
    ];
  }

  else{
    return [
      "Stay consistent",
      "Track progress"
    ];
  }
}

function addGoal(){

  let input = document.getElementById("goalInput");

  let goalText = input.value.trim();

  if(goalText === ""){
    alert("Please enter a goal");
    return;
  }

  goalText = correctGrammar(goalText);

  let category = getCategory(goalText);

  let steps = generateSteps(category);

  let goalData = {
    text: goalText,
    category: category,
    steps: steps
  };

  goals.push(goalData);

  localStorage.setItem(
    "goals",
    JSON.stringify(goals)
  );

  showGoals();

  input.value = "";
}

function showGoals(){

  let goalList =
    document.getElementById("goalList");

  goalList.innerHTML = "";

  goals.forEach(function(goal,index){

    let stepsHTML = "";

    goal.steps.forEach(function(step){
      stepsHTML += `<li>${step}</li>`;
    });

    let card = document.createElement("div");

    card.classList.add("goal-card");

    card.innerHTML = `
      <h3>Goal: ${goal.text}</h3>

      <p>
        <strong>Category:</strong>
        ${goal.category}
      </p>

      <ul>
        ${stepsHTML}
      </ul>

      <div class="actions">

        <button onclick="completeGoal(this)">
          Complete
        </button>

        <button onclick="editGoal(${index})">
          Edit
        </button>

        <button onclick="deleteGoal(${index})">
          Delete
        </button>

      </div>
    `;

    goalList.appendChild(card);
  });
}

function deleteGoal(index){

  goals.splice(index,1);

  localStorage.setItem(
    "goals",
    JSON.stringify(goals)
  );

  showGoals();
}

function editGoal(index){

  let newGoal = prompt(
    "Edit Goal",
    goals[index].text
  );

  if(newGoal){

    goals[index].text = newGoal;

    localStorage.setItem(
      "goals",
      JSON.stringify(goals)
    );

    showGoals();
  }
}

function completeGoal(button){

  let card = button.parentElement.parentElement;

  card.classList.toggle("completed");
}