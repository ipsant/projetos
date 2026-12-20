def get_number(prompt):
    while True:
        user_input = input(prompt)
        try:
            return float(user_input)
        except ValueError:
            print("Invalid input. Please enter a valid number.")

number1 = get_number("Please enter the firts number: ")
number2 = get_number("Please enter the second number: ")

valid_operation = ["+", "-", "*", "/"]
while True:
    operation = input("Choose an operation ( +, -, * or / ) : ")
    if operation in valid_operation:
        break
    else:
        print("Invalid operation. Please choose one of the following: +, -, * or /.")

if operation == "+":
    result = number1 + number2
elif operation == "-":
    result = number1 - number2
elif operation == "*":
    result = number1 * number2
elif operation == "/":
    if number2 != 0:
        result = number1 / number2
    else:
        result = "Undefined (Cannot divide by zero)"

print(f"Result: {number1} {operation} {number2} = {result}")