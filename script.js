function myFunction() {
    let voteAge = 18;
    let age = Number(document.getElementById("age").value);
    if (isNaN(age)) {
        document.getElementById("demo1").innerHTML = "Said to input your age not letters, noob";
    } else{
        voteAge = (age <18 ) ? "Go play outside rather than voting" : "Yes, you are Eligible but have some shame if you are checking your eligibility here";
        document.getElementById("demo1").innerHTML = voteAge;
    }
}