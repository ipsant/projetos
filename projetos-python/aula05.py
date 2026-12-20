# Ask for two numbers / Peça dois números
number1 = float(input("Enter the first number: "))
number2 = float(input("Enter the second number: "))

# Keep asking until the operation is valid
# Continue perguntando até a operação ser válida
while True:
    operation = input("Enter + to add or - to subtract: ")

    if operation == "+" or operation == "-":
        break
    print("Invalid operation. Please enter + or -.")

# Calculate the result / Calcule o resultado
if operation == "+":
    result = number1 + number2
else:
    result = number1 - number2

# Show the result / Mostre o resultado
print(f"Result: {number1} {operation} {number2} = {result}")