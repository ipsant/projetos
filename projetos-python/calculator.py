print("===============")
print("  CALCULADORA  ")
print("===============")
# Função para validar a entrada numérica do usuário
def get_number(prompt):
    while True:
        # Obter a entrada do usuário
        user_input = input(prompt)
        # Use um bloco try para capturar erros durante a conversão de ponto flutuante
        try:
            return float(user_input)
        except ValueError:
            print("Entrada inválida. POr favor, insira um número válido")

# Obter e validar a entrada do usuário para o primeiro e o segundo número
number1 = get_number("Por favor, digite o primeiro número: ")
number2 = get_number("Por favor, digite o segundo número: ")

# Liste as operações válidas
valid_operations = ["somar", "subtrair", "multiplicar", "dividir"]
while True:
    # Obter a entrada de operação do usuário
    operation = input("Escolha uma operação (somar, subtrair, multiplicar, dividir)")
    # Verifocar se é válido
    if operation in valid_operations:
        break
    else:
        # Erro de operação inválida
        print("Operação inválida. Por favor, escolha uma das seguintes opções: somar, subtrair, multiplicar ou dividir ")

# Execute a operação escolhida usando verificações condicionais e armazene o resultado para uso posterior.
if operation == "somar":
    result = number1 + number2
elif operation == "subtrair":
    result = number1 - number2
elif operation == "multiplicar":
    result = number1 * number2
elif operation == "dividir":
    # Lidar com divisão por zero
    if number2 != 0:
        result = number1 / number2
    else:
        result = "indefinido (não pode ser dividido por zero)"

# Exibir o resultado
print(f"O resultado de {operation} {number1} and {number2} é: {result}")
