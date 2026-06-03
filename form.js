// Get the modal
var modal = document.getElementById('id01');

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}
function signup()
{
var ename=document.getElementById("ename").value;
var pw1 = document.getElementById("pswd1").value;  
 var pw2 = document.getElementById("pswd2").value;  
 var emailpatt="[a-zA-Z0-9]{3,10}[@]{1}[a-zA-Z]{5}[.]{1}[a-z]{3}";
if(!ename.match(emailpatt))
{
alert("Enter valid email");
}
else  if(pw1 != pw2)  
  {   
    alert("Passwords did not match");  
  } 
  else 
  {  
    alert("record saved");  
  }
}