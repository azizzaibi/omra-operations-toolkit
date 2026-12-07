const STORAGE_KEY="omra-operations-toolkit-v1";
const sample=[
 {id:crypto.randomUUID(),name:"Voyageur exemple A",package:"Omra 14 jours",departure:"2027-01-24",room:"Quad",price:5850,paid:3500,claim:"",claimStatus:"none"},
 {id:crypto.randomUUID(),name:"Voyageur exemple B",package:"Omra 14 jours",departure:"2027-01-24",room:"Double",price:7350,paid:7350,claim:"Demande de chambre proche de l'ascenseur",claimStatus:"progress"}
];
let records=JSON.parse(localStorage.getItem(STORAGE_KEY)||"null")||sample;
let lang="fr";
const $=id=>document.getElementById(id);
const tr={
 fr:{title:"Gestion des opérations Omra",subtitle:"Un tableau simple pour les petites agences de voyages",export:"Exporter CSV",add:"Ajouter un pèlerin",demo:"Mode local :",privacy:"les données restent dans ce navigateur. N'ajoutez pas de données de passeport.",pilgrims:"Pèlerins",sales:"Ventes",collected:"Encaissé",balance:"Reste à payer",openClaims:"Réclamations ouvertes",registry:"Registre opérationnel",search:"Rechercher un nom, une promotion…",name:"Nom",package:"Promotion",departure:"Départ",room:"Chambre",price:"Prix",paid:"Payé",remaining:"Reste",claim:"Réclamation",claimStatus:"Statut réclamation",formTitle:"Dossier pèlerin",cancel:"Annuler",save:"Enregistrer",emptyTitle:"Aucun dossier trouvé",emptyText:"Ajoutez un dossier ou modifiez votre recherche.",footer:"Projet communautaire — aucune donnée n'est envoyée à un serveur.",records:"dossiers",none:"Aucune",open:"Ouverte",progress:"En cours",closed:"Clôturée",edit:"Modifier",delete:"Supprimer"},
 ar:{title:"إدارة عمليات العمرة",subtitle:"لوحة بسيطة لوكالات الأسفار الصغيرة",export:"تصدير CSV",add:"إضافة معتمر",demo:"الوضع المحلي:",privacy:"تبقى البيانات داخل هذا المتصفح. لا تضف بيانات جواز السفر.",pilgrims:"المعتمرون",sales:"المبيعات",collected:"المقبوض",balance:"المتبقي",openClaims:"الشكاوى المفتوحة",registry:"السجل التشغيلي",search:"البحث بالاسم أو البرنامج…",name:"الاسم",package:"البرنامج",departure:"المغادرة",room:"الغرفة",price:"السعر",paid:"المدفوع",remaining:"المتبقي",claim:"الشكوى",claimStatus:"حالة الشكوى",formTitle:"ملف المعتمر",cancel:"إلغاء",save:"حفظ",emptyTitle:"لا توجد ملفات",emptyText:"أضف ملفاً أو غيّر البحث.",footer:"مشروع مجتمعي — لا يتم إرسال أي بيانات إلى خادم.",records:"ملفات",none:"لا توجد",open:"مفتوحة",progress:"قيد المعالجة",closed:"مغلقة",edit:"تعديل",delete:"حذف"}
};
function money(n){return new Intl.NumberFormat(lang==="ar"?"ar-TN":"fr-TN",{maximumFractionDigits:3}).format(n)+" TND"}
function persist(){localStorage.setItem(STORAGE_KEY,JSON.stringify(records))}
function escapeHtml(v){return String(v).replace(/[&<>'"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"}[c]))}
function render(){
 const q=$("searchInput").value.trim().toLowerCase();
 const filtered=records.filter(r=>[r.name,r.package,r.room,r.claim].some(v=>String(v).toLowerCase().includes(q)));
 $("recordsBody").innerHTML=filtered.map(r=>`<tr><td><strong>${escapeHtml(r.name)}</strong></td><td>${escapeHtml(r.package)}</td><td>${r.departure}</td><td>${escapeHtml(r.room)}</td><td>${money(+r.price)}</td><td>${money(+r.paid)}</td><td><strong>${money(Math.max(0,+r.price-(+r.paid)))}</strong></td><td><span class="badge ${r.claimStatus}">${tr[lang][r.claimStatus]}</span></td><td class="row-actions"><button data-edit="${r.id}">${tr[lang].edit}</button><button class="delete" data-delete="${r.id}">${tr[lang].delete}</button></td></tr>`).join("");
 $("emptyState").hidden=filtered.length!==0;
 $("recordCount").textContent=`${filtered.length} ${tr[lang].records}`;
 const sum=k=>records.reduce((a,r)=>a+(+r[k]||0),0);
 $("totalPilgrims").textContent=records.length;$("totalSales").textContent=money(sum("price"));$("totalPaid").textContent=money(sum("paid"));$("totalBalance").textContent=money(Math.max(0,sum("price")-sum("paid")));$("openClaims").textContent=records.filter(r=>["open","progress"].includes(r.claimStatus)).length;
}
function translate(){document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=tr[lang][e.dataset.i18n]);document.querySelectorAll("[data-i18n-placeholder]").forEach(e=>e.placeholder=tr[lang][e.dataset.i18nPlaceholder]);$("languageBtn").textContent=lang==="fr"?"العربية":"Français";render()}
function openForm(r={}){$("recordForm").reset();["recordId","name","package","departure","room","price","paid","claim","claimStatus"].forEach(k=>{if(r[k]!==undefined)$(k).value=r[k]});$("recordDialog").showModal()}
$("addBtn").onclick=()=>openForm();$("closeBtn").onclick=$("cancelBtn").onclick=()=>$("recordDialog").close();$("languageBtn").onclick=()=>{lang=lang==="fr"?"ar":"fr";translate()};$("searchInput").oninput=render;
$("recordForm").onsubmit=e=>{e.preventDefault();const data={id:$("recordId").value||crypto.randomUUID(),name:$("name").value.trim(),package:$("package").value.trim(),departure:$("departure").value,room:$("room").value,price:+$("price").value,paid:+$("paid").value,claim:$("claim").value.trim(),claimStatus:$("claimStatus").value};const i=records.findIndex(r=>r.id===data.id);i<0?records.push(data):records[i]=data;persist();render();$("recordDialog").close()};
$("recordsBody").onclick=e=>{const edit=e.target.dataset.edit,del=e.target.dataset.delete;if(edit)openForm(records.find(r=>r.id===edit));if(del&&confirm(`${tr[lang].delete} ?`)){records=records.filter(r=>r.id!==del);persist();render()}};
$("exportBtn").onclick=()=>{const cols=["name","package","departure","room","price","paid","claim","claimStatus"];const csv=[cols.join(","),...records.map(r=>cols.map(c=>`"${String(r[c]??"").replaceAll('"','""')}"`).join(","))].join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+csv],{type:"text/csv"}));a.download=`omra-operations-${new Date().toISOString().slice(0,10)}.csv`;a.click();URL.revokeObjectURL(a.href)};
translate();

