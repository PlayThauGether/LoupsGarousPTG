// Compile le JSX de l'app en JavaScript normal (plus de Babel dans le navigateur)
const babel=require('@babel/core'), fs=require('fs');
const [,,src,out]=process.argv;
const r=babel.transformSync(fs.readFileSync(src,'utf8'),{presets:[['@babel/preset-react',{runtime:'classic'}]],babelrc:false,configFile:false,compact:false,comments:false});
fs.writeFileSync(out,r.code+'\n');
