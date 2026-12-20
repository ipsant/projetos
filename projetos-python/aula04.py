# Ask for numbers / Peça dois números
number1 = float(input("Enter the first number: "))
number2 = float(input("Enter the second number: "))

# Ask for an operation / Peça uma operação
operation = input("Enter + to add or - to subtract: ")

# Check the operation / Verifique a operação
if operation == "+":
    result = number1 + number2
# Senão, se operation for "-", então calcule number1 - number2
elif operation == "-":
    result = number1 - number2
else:
    result = None
    print("Invalid operation. Please enter + or -.")

# Show the result only if the operation is valid
# Mostre o resultado apenas se a operação for válida
if result is not None:
    print(f"Result: {result}")