let data = JSON.parse(localStorage.getItem("emps") || "[]");
let chart;
let role="viewer";

function login(){

if(user.value==="Oxar" && pass.value==="Just"){
role="admin";
}
else if(user.value==="user1" && pass.value==="1"){
role="viewer";
}
else{
err.textContent="❌ خطأ";
return;
}

loginPage.style.display="none";
app.style.display="block";

render();
}

function logout(){
location.reload();
}

const ranks=[
"مستجد","جندي","جندي أول","عريف","وكيل رقيب","رقيب",
"رقيب أول","رئيس رقباء","ملازم","ملازم أول","نقيب","رائد",
"مقدم","عقيد","عميد","لواء","فريق","فريق أول",
"نائب رئيس الشرطة","رئيس الشرطة","نائب وزير الداخلية","وزير الداخلية"
];

function autoRank(points){
let i=Math.floor(points/200);
return ranks[Math.min(i,ranks.length-1)];
}

function add(){
if(role!=="admin") return;

data.push({
id:Date.now(),
name:empName.value||"بدون اسم",
points:Number(empPoints.value)||0,
rank:autoRank(Number(empPoints.value)||0),
wings:[]
});

save(); render();
}

function save(){
localStorage.setItem("emps",JSON.stringify(data));
}

function plus(id){
if(role!=="admin") return;

data=data.map(e=>{
if(e.id===id){
e.points+=10;
e.rank=autoRank(e.points);
}
return e;
});
save(); render();
}

function minus(id){
if(role!=="admin") return;

data=data.map(e=>{
if(e.id===id){
e.points=Math.max(0,e.points-10);
e.rank=autoRank(e.points);
}
return e;
});
save(); render();
}

function promote(id){
if(role!=="admin") return;

data=data.map(e=>{
let i=ranks.indexOf(e.rank);
if(e.id===id && i<ranks.length-1) e.rank=ranks[i+1];
return e;
});
save(); render();
}

function demote(id){
if(role!=="admin") return;

data=data.map(e=>{
let i=ranks.indexOf(e.rank);
if(e.id===id && i>0) e.rank=ranks[i-1];
return e;
});
save(); render();
}

function del(id){
if(role!=="admin") return;

data=data.filter(e=>e.id!==id);
save(); render();
}

function render(){
tb.innerHTML="";

data.forEach(e=>{
tb.innerHTML+=`
<tr>
<td>${e.name}</td>
<td>${e.points}</td>
<td><span class="rank">${e.rank}</span></td>

<td>
<div class="actions ${role==='viewer'?'locked':''}">
<button class="plus" onclick="plus(${e.id})">+10</button>
<button class="minus" onclick="minus(${e.id})">-10</button>
<button class="promo" onclick="promote(${e.id})">ترقية</button>
<button class="demote" onclick="demote(${e.id})">تنتيل</button>
<button class="danger" onclick="del(${e.id})">حذف</button>
</div>
</td>
</tr>
`;
});

drawChart();
}

function drawChart(){
if(chart) chart.destroy();

chart=new Chart(document.getElementById("chart"),{
type:"bar",
data:{
labels:data.map(e=>e.name),
datasets:[{
label:"النقاط",
data:data.map(e=>e.points),
backgroundColor:"#8b5cf6"
}]
}
});
}
