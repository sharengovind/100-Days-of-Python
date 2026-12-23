# Displays a welcome message when the Band Name Generator starts.
print("Welcome to the band Name Generator")

# Asks the user for the city they grew up in and stores their response.
# \n moves the cursor to a new line after displaying the question.
city = input("Which city did you grow up in?\n")

# Asks the user for their pet's name and stores their response.
pet = input("What is the name of your pet?\n")

# Combines the city and pet name with a space between them
# and displays the generated band name.
print("Your band name could be: " + city + " " + pet)