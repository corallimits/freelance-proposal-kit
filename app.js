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
  if(sectionNames.has(line)){if(current)sections.push(current);current={title:line,body:[]};}
  else if(current)current.body.push(line);
 }
 if(current)sections.push(current);
 const body=sections.map(s=>'<section class="section"><h2>'+escapeHtml(s.title)+'</h2><p>'+s.body.map(escapeHtml).join("<br>")+'</p></section>').join("");
 const projectName=value("project")||"Project proposal";
 const client=value("client");
 const author=value("name");
 const today=new Intl.DateTimeFormat(undefined,{year:"numeric",month:"long",day:"numeric"}).format(new Date());
 const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><title>'+escapeHtml(projectName)+' — Proposal</title><style>'+
 '@page{size:A4;margin:18mm 17mm}*{box-sizing:border-box}body{margin:0;color:#202b3c;font:10.5pt/1.65 Arial,Helvetica,sans-serif}.top{border-bottom:3px solid #465bd0;padding:0 0 18px;margin-bottom:26px}.brand{font-size:9pt;font-weight:700;letter-spacing:2px;color:#465bd0;text-transform:uppercase}.kicker{font-size:8pt;letter-spacing:1.5px;color:#65718a;font-weight:bold;margin-top:28px}.title{font-size:29pt;line-height:1.15;letter-spacing:-.7px;margin:7px 0 13px;color:#172033}.meta{display:flex;gap:30px;color:#667085;font-size:9pt}.meta b{display:block;color:#273449;font-size:9pt;margin-top:3px}.intro{background:#f3f5ff;border-left:3px solid #465bd0;padding:14px 17px;margin:22px 0 24px;page-break-inside:avoid}.greeting{font-weight:bold;margin:0 0 5px}.intro p{margin:0}.section{margin:0 0 17px;page-break-inside:avoid}.section h2{font-size:10pt;letter-spacing:1.1px;color:#465bd0;margin:0 0 5px;padding-bottom:5px;border-bottom:1px solid #e3e7ef}.section p{margin:0;white-space:normal;overflow-wrap:anywhere}.section:nth-of-type(5) p{font-weight:bold}.footer{border-top:1px solid #e3e7ef;margin-top:30px;padding-top:10px;color:#8a93a3;font-size:8pt;display:flex;justify-content:space-between}.signature{margin-top:25px;font-weight:bold}.signature span{display:block;font-weight:normal;color:#667085;margin-top:3px}@media print{body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}'+
 '</style></head><body><header class="top"><div class="brand">Proposal Kit</div><div class="kicker">PROJECT PROPOSAL</div><h1 class="title">'+escapeHtml(projectName)+'</h1><div class="meta"><div>PREPARED FOR<b>'+escapeHtml(client||"Client")+'</b></div><div>PREPARED BY<b>'+escapeHtml(author||"Your name")+'</b></div><div>DATE<b>'+escapeHtml(today)+'</b></div></div></header><div class="intro"><p class="greeting">'+escapeHtml(greeting)+'</p><p>'+escapeHtml(intro)+'</p></div>'+body+'<div class="signature">Best regards,<span>'+escapeHtml(author||"Your name")+'</span></div><footer class="footer"><span>CONFIDENTIAL PROJECT PROPOSAL</span><span>Prepared with Proposal Kit</span></footer><script>window.onload=()=>{window.focus();window.print()}<\/script></body></html>';
 const w=window.open("","_blank");if(!w){$("status").textContent="Allow pop-ups to print or save as PDF.";return}
 w.document.open();w.document.write(html);w.document.close();
 $("status").textContent="Formatted proposal opened. Choose “Save as PDF” in the print dialog.";
});
