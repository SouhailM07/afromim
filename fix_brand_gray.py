import os
import re

for root, _, files in os.walk('src'):
    for file in files:
        if file.endswith(('.tsx', '.ts')):
            filepath = os.path.join(root, file)
            with open(filepath, 'r') as f:
                content = f.read()

            content = re.sub(r'\btext-brand-gray(?!/|-light)(?! dark:)', r'text-brand-gray dark:text-white/70', content)

            with open(filepath, 'w') as f:
                f.write(content)
