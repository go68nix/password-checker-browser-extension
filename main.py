def extractmiddlecolumn(file_path):
    with open(file_path, 'r') as file:
        lines = file.readlines()
        middle_column = []
        for line in lines:
            parts = line.split(",")
            if len(parts) >= 2:
                print(parts[1])
        return middle_column
print(extractmiddlecolumn('password-checker-extension/top_200_passwords.txt'))

