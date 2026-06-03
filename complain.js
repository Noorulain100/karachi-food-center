function send()
{
var ename=document.getElementById("ename").value;

 var emailpatt="[a-zA-Z0-9]{3,10}[@]{1}[a-zA-Z]{5}[.]{1}[a-z]{3}";
if(!ename.match(emailpatt))
{
alert("Enter valid email");
}
  else 
  {  
    alert("we are sorry for the inconvenience...we will try to improve our service");  
  }
}