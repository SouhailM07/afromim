import os
import re

for root, _, files in os.walk('src'):
    for file in files:
        if file.endswith(('.tsx', '.ts')):
            filepath = os.path.join(root, file)
            with open(filepath, 'r') as f:
                content = f.read()

            content = re.sub(r'border-brand-navy/(\d+)(?! dark:)', r'border-brand-navy/\1 dark:border-white/\1', content)

            with open(filepath, 'w') as f:
                f.write(content)
