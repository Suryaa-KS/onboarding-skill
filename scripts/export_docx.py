import re
import sys
from docx import Document


def convert(input_path, output_path):
    with open(input_path, encoding='utf-8') as f:
        lines = f.read().splitlines()

    doc = Document()
    in_code_block = False

    for line in lines:
        stripped = line.strip()

        if stripped.startswith('```'):
            in_code_block = not in_code_block
            continue

        if in_code_block:
            p = doc.add_paragraph(line)
            for run in p.runs:
                run.font.name = 'Consolas'
            continue

        if not stripped:
            continue
        if stripped.startswith('## '):
            doc.add_heading(stripped[3:].strip(), level=2)
        elif stripped.startswith('# '):
            doc.add_heading(stripped[2:].strip(), level=1)
        elif stripped.startswith('- '):
            doc.add_paragraph(stripped[2:].strip(), style='List Bullet')
        elif re.match(r'^\d+\.\s', stripped):
            doc.add_paragraph(re.sub(r'^\d+\.\s', '', stripped), style='List Number')
        else:
            doc.add_paragraph(stripped)

    doc.save(output_path)
    print(f'{output_path} created')


if __name__ == '__main__':
    if len(sys.argv) < 2:
        print('Usage: python export_docx.py <onboarding_markdown_file> [output_docx_file]')
        sys.exit(1)
    input_path = sys.argv[1]
    output_path = sys.argv[2] if len(sys.argv) > 2 else 'Onboarding_Guide.docx'
    convert(input_path, output_path)
