num1 = float(input("Digite o primeiro número: "))
num2 = float(input("Digite o segundo número: "))

operacao = input("Digite + para somar ou - para subtrair: ")

if operacao == "+":
    result = num1 + num2
else:
    result = num1 - num2

print(f"O resultado de {num1} + {num2} é = {result}")