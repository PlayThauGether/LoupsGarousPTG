#!/usr/bin/env python3
"""Construit le site prêt pour GitHub Pages dans build/ à partir de src/."""
import os, re, shutil, subprocess, sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC=os.path.join(ROOT,'src'); OUT=os.path.join(ROOT,'build'); NM=os.path.join(ROOT,'tools','node_modules')
VERSION=sys.argv[1] if len(sys.argv)>1 else 'dev'
ASSETS_DIR=sys.argv[2] if len(sys.argv)>2 else None
if os.path.isdir(OUT): shutil.rmtree(OUT)
os.makedirs(OUT+'/vendor'); os.makedirs(OUT+'/fonts')
# 1. app.js compilé
subprocess.run(['node',os.path.join(ROOT,'tools','compile.js'),SRC+'/app.jsx',OUT+'/app.js'],check=True,cwd=os.path.join(ROOT,'tools'))
shutil.copy(SRC+'/theme.js',OUT); shutil.copy(SRC+'/pwa.js',OUT); shutil.copy(SRC+'/splash.js',OUT)
# 2. React hébergé avec le site
shutil.copy(NM+'/react/umd/react.production.min.js',OUT+'/vendor/')
shutil.copy(NM+'/react-dom/umd/react-dom.production.min.js',OUT+'/vendor/')
# 3. Polices hébergées avec le site
def fontcss(pkg,weights,outname):
    css=[]
    for w in weights:
        for sub in ('latin-ext','latin'):
            p=f'{NM}/@fontsource/{pkg}/{sub}-{w}.css'
            if not os.path.exists(p): continue
            c=open(p).read()
            for f in re.findall(r"url\(\./files/([^)]+?\.woff2)\)",c): shutil.copy(f'{NM}/@fontsource/{pkg}/files/{f}',OUT+'/fonts/')
            c=re.sub(r"url\(\./files/([^)]+?\.woff2)\) format\('woff2'\), url\([^)]+\) format\('woff'\)",r"url(\1) format('woff2')",c)
            css.append(c)
    open(OUT+'/fonts/'+outname,'a').write('\n'.join(css))
fontcss('outfit',[400,500,600,700],'fonts.css')
fontcss('silkscreen',[400,700],'arcade.css')
fontcss('vt323',[400],'arcade.css')
# 4. index.html
tpl=open(SRC+'/index.tpl.html').read()
scripts='<script src="vendor/react.production.min.js"></script>\n<script src="vendor/react-dom.production.min.js"></script>\n<script src="app.js"></script>\n<script src="pwa.js"></script>'
open(OUT+'/index.html','w').write(tpl.replace('@@SCRIPTS@@',scripts))
# 5. manifest et images (icônes)
shutil.copy(SRC+'/manifest.json',OUT)
if ASSETS_DIR:
    for f in os.listdir(ASSETS_DIR):
        if re.match(r'(icon-.*|favicon.*)\.(png|ico)$',f): shutil.copy(os.path.join(ASSETS_DIR,f),OUT)
# 6. service worker : la liste des fichiers à garder hors ligne = TOUS les fichiers du site
files=sorted(os.path.relpath(os.path.join(d,f),OUT).replace(os.sep,'/') for d,_,fs in os.walk(OUT) for f in fs)
files=['']+[f for f in files if not f.startswith('src/') and f not in ('sw.js','.nojekyll')]
sw=open(SRC+'/sw.js').read().replace('@@VERSION@@',VERSION).replace('@@ASSETS@@',',\n  '.join(repr(f) for f in files))
open(OUT+'/sw.js','w').write(sw)
open(OUT+'/.nojekyll','w').close()
shutil.copytree(SRC,OUT+'/src')
print('build OK',VERSION)
