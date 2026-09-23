import re

with open('src/components/ContactForm.tsx', 'r') as f:
    content = f.read()

# Add dark:text-white to all inputs, selects, textareas
content = re.sub(
    r'(className="[^"]*bg-white dark:bg-\[#0F172A\][^"]*)(")',
    r'\1 text-brand-navy dark:text-white\2',
    content
)

with open('src/components/ContactForm.tsx', 'w') as f:
    f.write(content)
