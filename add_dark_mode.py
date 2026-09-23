import os
import re

for root, _, files in os.walk('src'):
    for file in files:
        if file.endswith(('.tsx', '.ts')):
            filepath = os.path.join(root, file)
            with open(filepath, 'r') as f:
                content = f.read()

            # bg-[#FDFBF7] -> bg-[#FDFBF7] dark:bg-[#0B1120]
            content = content.replace('bg-[#FDFBF7]', 'bg-[#FDFBF7] dark:bg-[#0B1120]')
            
            # text-brand-navy (without trailing slash and opacity) -> text-brand-navy dark:text-white
            content = re.sub(r'text-brand-navy(?!/)', r'text-brand-navy dark:text-white', content)

            # text-brand-navy/opacity -> text-brand-navy/opacity dark:text-white/opacity
            content = re.sub(r'text-brand-navy/(\d+)', r'text-brand-navy/\1 dark:text-white/\1', content)

            # bg-white (only if it makes sense, e.g. for cards).
            # Instead of blindly changing bg-white, let's see where it is used.
            # bg-white -> bg-white dark:bg-slate-900

            with open(filepath, 'w') as f:
                f.write(content)

