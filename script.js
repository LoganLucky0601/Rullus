'use strict';
const nav=document.querySelector('#nav'), toggle=document.querySelector('.menu-toggle');
function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.querySelector('.sr').textContent='Abrir menu';}
toggle.addEventListener('click',()=>{const open=!nav.classList.contains('open');nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.querySelector('.sr').textContent=open?'Fechar menu':'Abrir menu';});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();toggle.focus();}});
matchMedia('(min-width: 1101px)').addEventListener('change',closeMenu);
const form=document.querySelector('#quote-form');
document.querySelectorAll('[data-event]').forEach(b=>b.addEventListener('click',()=>{form.elements.evento.value=b.dataset.event;document.querySelector('#orcamento').scrollIntoView();form.elements.nome.focus({preventScroll:true});}));
const d=new Date();form.elements.data.min=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const values=new FormData(form);const text=['Olá, Rullus! Gostaria de solicitar um orçamento.','',`Nome: ${values.get('nome')}`,`Telefone: ${values.get('telefone')}`,`E-mail: ${values.get('email')}`,`Evento: ${values.get('evento')}`,`Data: ${values.get('data')||'A definir'}`,`Convidados: ${values.get('convidados')||'A definir'}`,`Local: ${values.get('local')||'A definir'}`,`Detalhes: ${values.get('mensagem')||'A definir'}`].join('\n');const url='https://wa.me/5531999229811?text='+encodeURIComponent(text);const status=document.querySelector('#form-status');status.replaceChildren(document.createTextNode('Mensagem preparada. Confirme o envio no WhatsApp. '));const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent='Abrir WhatsApp novamente';link.style.textDecoration='underline';status.append(link);window.open(url,'_blank','noopener,noreferrer');});
const gallery=document.querySelector('#lightbox'), picture=document.querySelector('#lightbox-image'), galleryStatus=document.querySelector('#lightbox-status');
function fallback(img){img.classList.add('broken');img.setAttribute('aria-hidden','true');}
document.querySelectorAll('.photo img').forEach(img=>{img.addEventListener('error',()=>fallback(img));if(img.complete&&!img.naturalWidth)fallback(img);});
document.querySelectorAll('.gallery-item').forEach(b=>b.addEventListener('click',()=>{const img=b.querySelector('img');document.querySelector('#lightbox-title').textContent=b.dataset.caption;galleryStatus.textContent='';picture.alt=img.alt;picture.hidden=false;picture.src=img.currentSrc||img.src;if(img.classList.contains('broken')){picture.hidden=true;galleryStatus.textContent='Fotografia externa indisponível. Confira as publicações no perfil oficial do Rullus.';}gallery.showModal();}));
picture.addEventListener('error',()=>{picture.hidden=true;galleryStatus.textContent='Fotografia externa indisponível. Confira o perfil oficial do Rullus.';});
picture.addEventListener('load',()=>{picture.hidden=false;galleryStatus.textContent='';});
const privacy=document.querySelector('#privacy');['#privacy-open','#privacy-footer'].forEach(s=>document.querySelector(s).addEventListener('click',()=>privacy.showModal()));
document.querySelectorAll('dialog').forEach(dialog=>{dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});});
document.querySelector('#year').textContent=d.getFullYear();
