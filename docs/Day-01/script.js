
// Function that generates a band name using the user's city and pet name.
function generateBandName() {

    // Retrieves the value entered in the city input field.
    // .trim() removes any unnecessary spaces from the beginning and end.
    let city = document.getElementById("city").value.trim()

    // Retrieves the value entered in the pet name input field.
    // .trim() ensures that spaces alone are not treated as valid input.
    let pet = document.getElementById("pet").value.trim()

    // Checks whether either the city or pet name field is empty.
    // || is the logical OR operator, so the condition is true
    // if at least one of the fields is empty.
    if (city === "" || pet === "") {

        // Displays a validation message if either input is missing.
        // textContent updates the text inside the HTML element with id="result".
        document.getElementById("result").textContent =
        "Please enter both your city and pet name! ";

    } else {

        // Combines the city and pet name with a space between them.
        let bandName = city+" "+pet;

        // Displays the generated band name on the webpage.
        document.getElementById("result").textContent = bandName;
    } 
}

// Function that clears the previously displayed result.
function clearResult() {

    // Sets the result element's text content to an empty string.
    // This removes the previous band name or validation message
    // whenever the user starts editing either input field.
    document.getElementById("result").textContent = ("")
}
