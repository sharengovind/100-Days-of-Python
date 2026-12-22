function generateBandName() {
    let city = document.getElementById("city").value.trim()
    let pet = document.getElementById("pet").value.trim()

    if (city === "" || pet === "") {
        document.getElementById("result").textContent =
        "Please enter both your city and pet name! ";
    } else{
        let bandName = city+" "+pet;
        document.getElementById("result").textContent = bandName;
    } 
}

function clearResult() {
    document.getElementById("result").textContent = ("")
}