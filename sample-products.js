const artwork=(label,accent,style='bottle')=>{
 const shape=style==='tube'?'<path d="M105 58h90l-12 235h-66z" fill="#f4f1e9" stroke="#243b35" stroke-width="5"/><path d="M112 90h76v38h-76z" fill="'+accent+'"/>':style==='jar'?'<rect x="82" y="125" width="156" height="150" rx="24" fill="#f4f1e9" stroke="#243b35" stroke-width="5"/><rect x="76" y="105" width="168" height="32" rx="9" fill="'+accent+'"/>':style==='box'?'<rect x="78" y="70" width="164" height="220" rx="12" fill="#f4f1e9" stroke="#243b35" stroke-width="5"/><path d="M78 90h164v48H78z" fill="'+accent+'"/>':'<rect x="105" y="82" width="110" height="210" rx="28" fill="#f4f1e9" stroke="#243b35" stroke-width="5"/><rect x="133" y="48" width="54" height="40" rx="8" fill="'+accent+'"/>';
 const safe=label.replace(/[&<>]/g,' ').slice(0,25);
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="320" height="360" viewBox="0 0 320 360"><rect width="320" height="360" rx="28" fill="#f0f5f2"/><circle cx="160" cy="180" r="132" fill="'+accent+'" opacity=".12"/>'+shape+'<text x="160" y="190" text-anchor="middle" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#203c34">'+safe+'</text><text x="160" y="218" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" letter-spacing="2" fill="#54756b">DAILY AURA TEST</text></svg>';
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
};
const rows=[
 ['QA-DA-1001','Vitamin C Glow Face Serum','Minimalist','Skin Care','Serum',599,449,312,[['15 ml',299,229,155],['30 ml',599,449,312]],'bottle','#e7a24b'],
 ['QA-DA-1002','Hydrating Aqua Gel Moisturizer','Pond’s','Skin Care','Cream',349,279,184,[['50 g',199,159,105],['100 g',349,279,184]],'jar','#64b9c2'],
 ['QA-DA-1003','Ultra Matte Sunscreen SPF 50 PA++++','Fixderma','Skin Care','Sunscreen',475,399,265,[['40 g',299,249,165],['75 g',475,399,265],['120 g',699,579,390]],'tube','#e4c34e'],
 ['QA-DA-1004','Rosemary & Biotin Strengthening Shampoo','Mamaearth','Hair Care','Shampoo',449,369,242,[['100 ml',199,169,110],['250 ml',449,369,242],['400 ml',649,529,348]],'bottle','#6a9e75'],
 ['QA-DA-1005','Professional Repair Hair Mask','L’Oréal Paris','Hair Care','Hair Mask',699,599,410,[['200 ml',699,599,410]],'jar','#b98bcb'],
 ['QA-DA-1006','Hydra Lip Tint – Rosewood','Blue Heaven','Makeup','Lipstick',199,149,91,[['4.5 ml',199,149,91]],'box','#c76f85'],
 ['QA-DA-1007','HD Skin Perfecting Foundation','Maybelline','Makeup','Foundation',899,749,515,[['18 ml',499,419,285],['30 ml',899,749,515]],'bottle','#bd986e'],
 ['QA-DA-1008','Long-Wear Kajal Waterproof','Lakme','Makeup','Eyeliner',225,179,112,[],'box','#333b45'],
 ['QA-DA-1009','Glycerin & Aloe Gentle Bathing Bar','Pears','Personal Care','Soap',85,72,48,[['75 g',45,39,25],['125 g',85,72,48]],'box','#77b7a0'],
 ['QA-DA-1010','Fresh Citrus Deodorant Body Spray','Nivea','Personal Care','Deodorant',299,239,154,[['150 ml',299,239,154]],'bottle','#e9bd56'],
 ['QA-DA-1011','Eau De Parfum – Midnight Oud','Bella Vita','Fragrance','Perfume',1299,999,655,[['20 ml',399,329,210],['50 ml',899,699,455],['100 ml',1299,999,655]],'bottle','#6b668f'],
 ['QA-DA-1012','Everyday Nourishing Hand Cream','Vaseline','Personal Care','Body Wash',0,0,0,[],'tube','#e5a1a9']
];
export const sampleProducts=rows.map(([id,name,brand,category,subcategory,mrp,sale,cost,variants,style,accent],i)=>({
 id,name,brand,category,subcategory,mrp,sale,cost,status:'Unpublished',image:i===7||i===11?'':artwork(brand,accent,style),
 size:'',clearingOut:i===10,outOfStock:i===11,
 variants:variants.map(([label,vmrp,vsale,vcost])=>({label,mrp:vmrp,sale:vsale,cost:vcost}))
}));
