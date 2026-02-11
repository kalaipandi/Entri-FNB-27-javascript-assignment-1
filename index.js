// function calculateGrade() {

//   var s1 = document.getElementById("sub1").value;
//   var s2 = document.getElementById("sub2").value;
//   var s3 = document.getElementById("sub3").value;
//   var s4 = document.getElementById("sub4").value;
//   var s5 = document.getElementById("sub5").value;

//   s1 = Number(s1);
//   s2 = Number(s2);
//   s3 = Number(s3);
//   s4 = Number(s4);
//   s5 = Number(s5);

//   var total = s1 + s2 + s3 + s4 + s5;
//   var percentage = (total / 500) * 100;
//   var grade;
//   var status;

//   if (percentage >= 90) {
//     grade = "A+";
//   } else if (percentage >= 80) {
//     grade = "A";
//   } else if (percentage >= 70) {
//     grade = "B";
//   } else if (percentage >= 60) {
//     grade = "C";
//   } else {
//     grade = "D";
//   }

//   if (percentage >= 40) {
//     status = "Pass";
//   } else {
//     status = "Fail";
//   }

//   document.getElementById("total").innerHTML = "Total Marks: " + total;
//   document.getElementById("percentage").innerHTML = "Percentage: " + percentage + "%";
//   document.getElementById("grade").innerHTML = "Grade: " + grade;
//   document.getElementById("status").innerHTML = "Result: " + status;

// }



let total = 0;
let percentage = 0;
let grade = "";
let status = "";

function calculateGrade() {
  // From input boxes
  var s1 = Number(document.getElementById("sub1").value);
  var s2 = Number(document.getElementById("sub2").value);
  var s3 = Number(document.getElementById("sub3").value);
  var s4 = Number(document.getElementById("sub4").value);
  var s5 = Number(document.getElementById("sub5").value);

  processResult(s1, s2, s3, s4, s5);
  showOnPage();
}

function getMarks() {
  // From prompt
  var s1 = Number(prompt("Enter marks for Subject 1"));
  var s2 = Number(prompt("Enter marks for Subject 2"));
  var s3 = Number(prompt("Enter marks for Subject 3"));
  var s4 = Number(prompt("Enter marks for Subject 4"));
  var s5 = Number(prompt("Enter marks for Subject 5"));

  processResult(s1, s2, s3, s4, s5);
  alert("Marks entered successfully ✅");
}

// function showResult() {
  // Show in alert
//   alert(
//     "Total Marks: " + total +
//     "\nPercentage: " + percentage.toFixed(2) + "%" +
//     "\nGrade: " + grade +
//     "\nResult: " + status
//   );
// }

function processResult(s1, s2, s3, s4, s5) {
  total = s1 + s2 + s3 + s4 + s5;
  percentage = (total / 500) * 100;

  if (percentage >= 90) grade = "A+";
  else if (percentage >= 80) grade = "A";
  else if (percentage >= 70) grade = "B";
  else if (percentage >= 60) grade = "C";
  else grade = "D";

  status = (percentage >= 40) ? "Pass" : "Fail";
}

function showOnPage() {
  document.getElementById("total").innerHTML = "Total Marks: " + total;
  document.getElementById("percentage").innerHTML =
    "Percentage: " + percentage.toFixed(2) + "%";
  document.getElementById("grade").innerHTML = "Grade: " + grade;
  document.getElementById("status").innerHTML = "Result: " + status;
}

function clearAll() {

  // Clear input boxes
  document.getElementById("sub1").value = "";
  document.getElementById("sub2").value = "";
  document.getElementById("sub3").value = "";
  document.getElementById("sub4").value = "";
  document.getElementById("sub5").value = "";

  // Clear result text
  document.getElementById("total").innerHTML = "";
  document.getElementById("percentage").innerHTML = "";
  document.getElementById("grade").innerHTML = "";
  document.getElementById("status").innerHTML = "";

  // Reset stored values
  total = 0;
  percentage = 0;
  grade = "";
  status = "";

  alert("All data cleared ✅");
}