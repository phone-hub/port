function predict(){

let attendance = document.getElementById("attendance").value;
let marks = document.getElementById("marks").value;

let result = document.getElementById("result");

if(attendance < 60 || marks < 40)
{
result.innerHTML = "⚠️ Student is At Risk";
}
else
{
result.innerHTML = "✅ Student Performance is Good";
}

}