import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8').replaceAll('\r\n','\n')
let card=read('piko-card.js').split("if(!customElements.get('piko-card'))")[0]
function replace(a,b){
  if(!card.includes(a))throw Error('Source incompatible : '+a)
  card=card.replace(a,()=>b)
}
replace("config.entity||'input_text.piko'","config.entity||defaultSave(this.h)")
replace("this.idSave=id","if(this.idSave!==id)this.seenSave=false;this.idSave=id")
replace("'/local/piko.html?v=12&format='+encodeURIComponent(this.format)+'#ha'","gameURL+'#ha'")
replace("state=obj?.state,","state=obj?.state==='unknown'&&obj.attributes.max===255&&!this.seenSave?'':obj?.state,")
replace("let signature=JSON","if(state&&state!=='?')this.seenSave=true;let signature=JSON")
replace("!this.h.states[this.idSave])return","!this.h.states[this.idSave]||this.h.states[this.idSave].attributes.max!==255||this.h.states[this.idSave].state==='unavailable')return")
const js='// Generated with node tools/build-hacs.mjs from piko.html, piko-card.js and tools/editor.js\n(()=>{\nconst gameURL=URL.createObjectURL(new Blob(['+JSON.stringify(read('piko.html').replaceAll('piko-sound','pikolife-hacs-sound').replaceAll('piko-layout','pikolife-hacs-layout').replaceAll('piko-ha-previous','pikolife-hacs-previous'))+'],{type:"text/html;charset=utf-8"}))\n'+card+read('tools/editor.js')+'\n})()\n'
mkdirSync(new URL('../dist/',import.meta.url),{recursive:true})
writeFileSync(new URL('../dist/PikoLife-Card.js',import.meta.url),js)
