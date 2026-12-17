// Prices selected 2026-12-18 at Adil's request; confirm against real stock cost.
// Product pictures are AI-generated style images in images/ (SVG wrapper around JPEG so GitHub push works). Replace with real stock photos when available.
const PRODUCTS = [
 {id:1,name:"Essential Oversized Tee",category:"Men",price:2499,old:null,color:"#3a3a3a",image:["images/essential-oversized-tee.svg"],tag:"New",best:false,sizes:["S","M","L","XL"],colors:["Black","Grey"],desc:"Heavy 220gsm cotton with a relaxed drop shoulder. Built for daily wear."},
 {id:2,name:"Relaxed Cotton Shirt",category:"Men",price:3999,old:4999,color:"#6b6b63",image:["images/relaxed-cotton-shirt.svg"],tag:"Sale",best:true,sizes:["M","L","XL"],colors:["Sage","White"],desc:"Soft washed cotton shirt with a roomy fit. Wear it open or buttoned."},
 {id:3,name:"Straight Fit Chinos",category:"Men",price:4499,old:null,color:"#8c8272",image:["images/straight-fit-chinos.svg"],tag:"New",best:true,sizes:["S","M","L","XL"],colors:["Khaki","Navy"],desc:"Stretch twill chinos with a clean straight leg."},
 {id:4,name:"Heavyweight Hoodie",category:"Men",price:5499,old:null,color:"#222222",image:["images/heavyweight-hoodie.svg"],tag:"",best:true,sizes:["M","L","XL"],colors:["Black","Charcoal"],desc:"Thick fleece hoodie, brushed inside for warmth."},
 {id:5,name:"Linen Blend Kurta",category:"Women",price:3999,old:null,color:"#a89886",image:["images/linen-blend-kurta.svg"],tag:"New",best:false,sizes:["S","M","L"],colors:["Sand","White"],desc:"Light linen blend kurta that stays cool in summer."},
 {id:6,name:"Everyday Wide Trousers",category:"Women",price:3499,old:4299,color:"#5c5348",image:["images/everyday-wide-trousers.svg"],tag:"Sale",best:true,sizes:["S","M","L"],colors:["Brown","Black"],desc:"High waist, wide leg, soft drape. Easy to style."},
 {id:7,name:"Soft Knit Cardigan",category:"Women",price:4999,old:null,color:"#b7aa98",image:["images/soft-knit-cardigan.svg"],tag:"New",best:true,sizes:["S","M","L"],colors:["Oat","Black"],desc:"Cosy knit cardigan with a relaxed button front."},
 {id:8,name:"Classic Ribbed Tank",category:"Women",price:1499,old:null,color:"#7a6f64",image:["images/classic-ribbed-tank.svg"],tag:"",best:false,sizes:["S","M","L"],colors:["Black","White"],desc:"Stretch ribbed cotton tank. A layering essential."}
];
