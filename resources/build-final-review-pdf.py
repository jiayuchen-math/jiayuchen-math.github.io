"""Build the complete colored review and split it into twelve weekly PDFs."""
from pathlib import Path
import json
import os
import re
import subprocess
import tempfile
from pypdf import PdfReader,PdfWriter

root=Path(__file__).resolve().parent.parent
notes=root/'notes/mathematical-notes/calculus/final-review'
temporary=root.parent/'pdf-build'
temporary.mkdir(exist_ok=True)
environment={**os.environ,'TEMP':str(temporary),'TMP':str(temporary),'TMPDIR':str(temporary)}
with tempfile.TemporaryDirectory(prefix='mat1011-review-',dir=temporary) as tmp:
    source=Path(tmp)/'review.md'
    body=(notes/'all.md').read_text(encoding='utf-8')
    source.write_text(re.sub(r'^# MAT1011[^\n]*\n','',body).lstrip(),encoding='utf-8')
    subprocess.run(['pandoc',str(source),'--from=markdown+tex_math_dollars+fenced_divs','--standalone',
        '--pdf-engine=xelatex','--resource-path='+str(notes),
        '--lua-filter=resources/final-review-pdf.lua','--include-in-header=resources/final-review-pdf-header.source',
        '--metadata=title:MAT1011 Final Review','--metadata=author:Jiayu Chen',
        '--metadata=date:Lectures 1–49 · 30 November 2026',
        '-V','geometry:margin=24mm','-V','papersize:a4','-V','fontsize:11pt',
        '-V','mainfont:TeX Gyre Pagella','-V','linestretch:1.12','-V','colorlinks:true',
        '--toc','--toc-depth=1','-o',str(notes/'MAT1011-final-review.pdf')],cwd=root,env=environment,check=True)

reader=PdfReader(notes/'MAT1011-final-review.pdf')
assert all(':::' not in p.extract_text() for p in reader.pages),'Unrendered Markdown card delimiter'
entries=[]
def visit(outline):
    for item in outline:
        if isinstance(item,list): visit(item)
        else:
            match=re.match(r'Week (\d+)\b',item.title)
            if match: entries.append((int(match[1]),reader.get_destination_page_number(item)))
visit(reader.outline)
entries.sort()
assert [n for n,_ in entries]==list(range(1,13)),entries
report=[]
for i,(week,start) in enumerate(entries):
    end=entries[i+1][1] if i+1<len(entries) else len(reader.pages)
    writer=PdfWriter()
    for page in reader.pages[start:end]: writer.add_page(page)
    writer.add_metadata({'/Title':f'MAT1011 Final Review · Week {week}','/Author':'Jiayu Chen'})
    with (notes/f'week{week:02}.pdf').open('wb') as f: writer.write(f)
    report.append({'week':week,'pages':end-start,'firstPage':start+1})
(root/'resources/data/mat1011-review-pages.json').write_text(json.dumps(report,indent=2)+'\n',encoding='utf-8')
print(json.dumps({'totalPages':len(reader.pages),'weeks':report}))
