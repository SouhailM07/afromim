import os
import re

for root, _, files in os.walk('src'):
    for file in files:
        if file.endswith(('.tsx', '.ts')):
            filepath = os.path.join(root, file)
            with open(filepath, 'r') as f:
                content = f.read()

            # 1. Sections and general bg-white:
            # We will replace `bg-white` with `bg-white dark:bg-[#0B1120]` 
            # EXCEPT in cases where it's part of a button or card if we want a different color.
            # Actually, `dark:bg-brand-navy` is great for cards (#0F172A).
            
            # Let's just do a generic replacement for sections and cards:
            # First, replace `bg-white text-brand-navy dark:text-white` on buttons:
            # Button CTA (page.tsx): `bg-white text-brand-navy dark:text-white` -> `bg-brand-gold text-brand-navy dark:bg-brand-gold dark:text-brand-navy`
            # Wait, easier to just do `bg-white dark:bg-brand-navy` everywhere, and see if it looks good.
            content = re.sub(r'\bbg-white(?!/)(?! dark:bg-)', r'bg-white dark:bg-[#0F172A]', content)

            # Let's fix the CTA in page.tsx that has `text-brand-navy dark:text-white` inside `bg-white`
            # Actually, if it becomes `bg-white dark:bg-[#0F172A] text-brand-navy dark:text-white`, it's navy bg with white text! That works beautifully!
            
            with open(filepath, 'w') as f:
                f.write(content)
