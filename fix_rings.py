import os
import re

for root, _, files in os.walk('src'):
    for file in files:
        if file.endswith(('.tsx', '.ts')):
            filepath = os.path.join(root, file)
            with open(filepath, 'r') as f:
                content = f.read()

            content = re.sub(r'bg-black/\[0\.03\](?! dark:)', r'bg-black/[0.03] dark:bg-white/[0.03]', content)
            content = re.sub(r'ring-black/5(?! dark:)', r'ring-black/5 dark:ring-white/5', content)

            with open(filepath, 'w') as f:
                f.write(content)
