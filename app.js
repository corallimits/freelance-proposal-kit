const $=id=>document.getElementById(id);
const fields=["name","client","project","problem","solution","scope","deliverables","timeline","validity","price","currency","payment","notes","portfolio"];
const value=id=>$(id).value.trim();
function generate(){
 const d=Object.fromEntries(fields.map(k=>[k,value(k)]));
 const tone=value("tone");
 const greeting=d.client?"Hi "+d.client+",":"Hello,";
 const intro=tone==="Friendly"?"Thanks for considering me for this project. I'd love to help.":tone==="Concise"?"Here is my proposal for your project.":"Thank you for the opportunity to submit this proposal. I look forward to the possibility of working together.";
 const heading=tone==="Concise"?"Project proposal":"Proposal";
 let out=[heading.toUpperCase(),"",greeting,"",intro,"","PROJECT",d.project||"[Project title]","","THE CHALLENGE",d.problem||"[Describe the client's challenge]","","MY APPROACH",d.solution||"[Describe your solution]","","SCOPE OF WORK",d.scope||"[List the work included]","","DELIVERABLES",d.deliverables||"[List the deliverables]","","TIMELINE",d.timeline||"[Add estimated timeline]","","INVESTMENT",d.price?d.currency+" "+Number(d.price).toLocaleString(undefined,{maximumFractionDigits:2}):"[Add price]","","PAYMENT TERMS",d.payment||"[Add payment terms]","","VALIDITY","This proposal is valid for "+(d.validity||"14 days")+"."]; 
 if(d.notes)out.push("","NOTES & ASSUMPTIONS",d.notes);
 if(d.portfolio)out.push("","PORTFOLIO",d.portfolio);
 out.push("","NEXT STEPS","If this proposal looks good, reply to confirm and we can agree on the start date.","","Best regards,",d.name||"[Your name]");
 $("result").value=out.join("\n");
 $("cover").value=tone==="Friendly"?greeting+"\n\nI've put together a proposal for "+(d.project||"your project")+". Have a look and let me know what you think. Happy to answer any questions.\n\n"+(d.name||"Best regards"):tone==="Concise"?greeting+"\n\nPlease find my proposal for "+(d.project||"your project")+". It includes the scope, deliverables, timeline, and pricing. I look forward to your feedback.\n\n"+(d.name||"Best regards"):greeting+"\n\nPlease find my proposal for "+(d.project||"your project")+". I've outlined the approach, scope, deliverables, timeline, and investment for your review. Please let me know if you have any questions.\n\n"+(d.name||"Best regards");
 $("empty-state").hidden=true;$("result-wrap").hidden=false;
 $("status").textContent="Draft generated. Review and edit it before sending.";
}
$("proposal-form").addEventListener("submit",e=>{e.preventDefault();generate()});
$("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("result").value);$("status").textContent="Proposal copied to clipboard."}catch{$("result").select();$("status").textContent="Select and copy the proposal text."}});
$("download").addEventListener("click",()=>{const blob=new Blob([$("result").value+"\n\nCOVER MESSAGE\n"+$("cover").value],{type:"text/plain;charset=utf-8"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="proposal.txt";a.click();URL.revokeObjectURL(a.href);$("status").textContent="Text file downloaded."});
$("print").addEventListener("click",()=>{
 const lines=$("result").value.split(/\r?\n/).map(s=>s.trim());
 const escapeHtml=s=>s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const sectionNames=new Set(["PROJECT","THE CHALLENGE","MY APPROACH","SCOPE OF WORK","DELIVERABLES","TIMELINE","INVESTMENT","PAYMENT TERMS","VALIDITY","NOTES & ASSUMPTIONS","PORTFOLIO","NEXT STEPS"]);
 const title=lines[0]||"Project Proposal";
 const greeting=lines[2]||"Hello,";
 const intro=lines[4]||"";
 const sections=[];let current=null;
 for(let i=5;i<lines.length;i++){
  const line=lines[i];if(!line)continue;
  if(line==="Best regards,")break;
  if(sectionNames.has(line)){if(current)sections.push(current);current={title:line,body:[]};}
  else if(current)current.body.push(line);
 }
 if(current)sections.push(current);
 const body=sections.map(s=>'<section class="section"><h2>'+escapeHtml(s.title)+'</h2><p>'+s.body.map(escapeHtml).join("<br>")+'</p></section>').join("");
 const projectName=value("project")||"Project proposal";
 const client=value("client");
 const author=value("name");
 const today=new Intl.DateTimeFormat(undefined,{year:"numeric",month:"long",day:"numeric"}).format(new Date());
 const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escapeHtml(projectName)+' — Proposal</title><link rel="stylesheet" href="https://freelance-proposal-kit-corallimits-5919.vercel.app/print.css"></head><body><header class="top"><div class="brand">Proposal Kit</div><div class="kicker">PROJECT PROPOSAL</div><h1 class="title">'+escapeHtml(projectName)+'</h1><div class="meta"><div>PREPARED FOR<b>'+escapeHtml(client||"Client")+'</b></div><div>PREPARED BY<b>'+escapeHtml(author||"Your name")+'</b></div><div>DATE<b>'+escapeHtml(today)+'</b></div></div></header><div class="intro"><p class="greeting">'+escapeHtml(greeting)+'</p><p>'+escapeHtml(intro)+'</p></div>'+body+'<div class="signature">Best regards,<span>'+escapeHtml(author||"Your name")+'</span></div><footer class="footer"><span>CONFIDENTIAL PROJECT PROPOSAL</span><span>Prepared with Proposal Kit</span></footer></body></html>'
 const w=window.open("","_blank");if(!w){$("status").textContent="Your browser blocked the proposal window. Allow pop-ups for this site, then try again.";return}
 const sheet=w.document.querySelector("link[rel=stylesheet]");
 sheet.addEventListener("load",()=>{w.focus();w.print()},{once:true});
 w.document.open();w.document.write(html);w.document.close();
 setTimeout(()=>{try{if(!w.closed){w.focus();w.print()}}catch{}},1800);
 $("status").textContent="Your print dialog is opening. Choose “Save as PDF”, then select a folder on your PC.";
});
