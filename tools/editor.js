function defaultSave(hass) {
  return 'input_text.pikolife_hacs'
}
class PikoLifeEditor extends HTMLElement {
  constructor(){
    super()
    const root=this.attachShadow({mode:'open'})
    root.innerHTML=`
      <style>
        :host{display:grid;gap:14px;padding:12px 0;color:var(--primary-text-color)}
        label{display:grid;gap:6px;font-weight:500}
        select{padding:10px;border:1px solid var(--divider-color,#aaa);border-radius:8px;
          color:inherit;background:var(--card-background-color,white);font:inherit;width:100%;min-width:0}
        .check{display:flex;align-items:center}small{line-height:1.5;color:var(--secondary-text-color)}
      </style>
      <label>Sauvegarde partagée<select name="entity"></select></label>
      <small role="status"></small>
      <label>Format<select name="format">
        <option value="1:1">Carré (1:1)</option><option value="1:2">Portrait (1:2)</option>
        <option value="2:1">Paysage (2:1)</option><option value="auto">Automatique</option>
      </select></label>
      <label class="check"><input name="telecommande" type="checkbox"> Activer la télécommande physique</label>
      <small>Active cette option sur un seul écran. Changer de sauvegarde ne transfère pas la partie.</small>`
    this.save=root.querySelector('[name=entity]')
    this.format=root.querySelector('[name=format]')
    this.remote=root.querySelector('input')
    root.addEventListener('change',e=>{
      if(!this.config)return
      const input=e.target
      this.config={...this.config,[input.name]:input===this.remote?input.checked:input.value}
      this.refresh()
      this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:{...this.config}},bubbles:true,composed:true}))
    })
  }
  set hass(v){this.h=v;this.refresh()}
  setConfig(config){this.config={...config};this.refresh()}
  refresh(){
    if(!this.config||!this.h)return
    const id=this.config.entity||defaultSave(this.h),states=this.h.states
    const options=Object.keys(states).filter(k=>k.startsWith('input_text.')&&Number(states[k].attributes?.max)===255).sort()
    if(!options.includes(id))options.unshift(id)
    const key=JSON.stringify(options)
    if(this.last!==key){
      this.save.replaceChildren(...options.map(k=>new Option(k,k)))
      this.last=key
    }
    this.save.value=id
    this.format.value=this.config.format||'1:1'
    this.remote.checked=this.config.telecommande===true
    this.shadowRoot.querySelector('small').textContent=!states[id]?
      'Crée une entrée Texte nommée PikoLife HACS, de 0 à 255 caractères, ou sélectionne une entrée dédiée.':
      Number(states[id].attributes?.max)!==255?'Règle la longueur maximale sur 255.':
      'Utilise une entrée réservée au jeu. Une entrée vide démarre une nouvelle partie.'
  }
}
if(!customElements.get('pikolife-editor'))customElements.define('pikolife-editor',PikoLifeEditor)
PikoCard.getConfigElement=()=>document.createElement('pikolife-editor')
PikoCard.getStubConfig=hass=>({type:'custom:pikolife-card',entity:defaultSave(hass),format:'1:1',telecommande:false})
if(!customElements.get('pikolife-card'))customElements.define('pikolife-card',PikoCard)
window.customCards=window.customCards||[]
if(!window.customCards.some(card=>card.type==='pikolife-card'))
  window.customCards.push({type:'pikolife-card',name:'PikoLife HACS',description:'Adopte un animal en 3D et retrouve-le sur tes tableaux de bord.',preview:false})
