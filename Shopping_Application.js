var admin=JSON.parse(localStorage.getItem("o"))||{
    name:"s",pass:"123"
};

var emp=JSON.parse(localStorage.getItem('yt'))||{};
var food=JSON.parse(localStorage.getItem("kl"))||{};
var total=JSON.parse(localStorage.getItem("toot"))||{};
var sup=JSON.parse(localStorage.getItem("su"))||{mony:0};
let usernaw=localStorage.getItem("username");
function stordata(data,dat){
    
    const josndata = JSON.stringify(data);
    localStorage.setItem(dat,josndata);
}


function napo() {
    
    var u= document.getElementById("pass").value;
    var p= document.getElementById("name").value;
   
    if (p=== admin.name && u === admin.pass) {
        localStorage.setItem('username',p);
         
        alert('تم تسجيل الدخول بنجاح!');
        
        window.open("admin.html");
    }else if(emp[p]){
        if(emp[p].pass===u){
            

            localStorage.setItem('username',p);

            alert("تم تسجيل الدخول بنجاح");
            window.open("Employe.html");
            
        }
        
    }else {
        
        alert('اسم المستخدم أو كلمة السر غير صحيحة.');
        alert(admin.name);
        alert(admin.pass);
        
    }
}
function addem(){
    let u= document.getElementById("user").value;
    let p= document.getElementById("pass").value;
    let sal = document.getElementById("sal").value;
    
    emp[u]={
        pass:p,salr:sal,name:u
    };
    stordata(emp,'yt');
   alert("تم الاضافه بنجاح");
    
}
function delet(){
    let name=document.getElementById("del").value;
    
    if(emp[name]){
        delete emp[name];
        stordata(emp,'yt');
        alert("تم الحذف بنجاح");
    }
    else{
        alert("عذراء الاسم غير موجود");
    }
}
function chang(){
    
    let namee = document.getElementById("name").value;
    let passs = document.getElementById("pass").value;
   
    if(namee === admin.name && passs === admin.pass){

        let newp=document.getElementById("new_pass").value;
        let newn=document.getElementById("new_nam").value;
        let ff={
            name:newn,
            pass:newp
        }
        
        stordata(ff,'o');
        
        
        alert("تم تغيرالقيم بنجاح"); 
        
    }else{
        alert('ghyt');
    }
}


function sal(){
   
    let pass = document.getElementById("pass").value;
    let num = document.getElementById("num").value;
    if(emp[usernaw].pass===pass){
        emp[usernaw].salr-=num;
        stordata(emp,'yt');
        alert(emp[usernaw].salr);
        alert('تم السحب بنجاح');
    }else{
        alert('كلمه السر غير صحيحه ');
    }

}

function displayu() {
    
    
    let us = document.getElementById("id");
    
    let html = 0;
      
    for (let user in emp) {
        if(emp[user]===undefined){
            delete emp[user];
            stordata(emp,'yt');
        }
        else{
            html+=1;
        const div=document.createElement('div');
            div.className='item';
            div.innerHTML = `<span class="number">${html + 1}.</span> <strong>الاسم:</strong> ${emp[user].name} <br> <strong>المرتب:</strong> ${emp[user].salr}`;
            us.appendChild(div);
        //html+= `<p>${emp[user].name}</p>`;
           // htm+=`<p>${emp[user].salr}</p>`;
            //ht+=`<p>${emp[user].pass}</p>`;
        }
    }
    
    
    //a.innerHTML=htm;
   // w.innerHTML=ht;
    //us.innerHTML = html;
   
}



function addfood(){
    
    var name=document.getElementById("user").value;
    var prise=document.getElementById("num").value;
      let nump=document.getElementById("sal").value;
    food[name]={
        prise:prise,nump:nump,name:name
    };
    stordata(food,'kl');
    alert("تم الاضافه");
    
}


function takefood(){
    
    let b=document.getElementById("num").value;
    let l=document.getElementById("name").value;
    
    
    if(food[l]){
        let c=Number(food[l].prise)*b;
        
        if(total[l]){
            food[l].nump-=b;
            total[l].num=Number(total[l].num)+Number(b);
            total.pris=Number(total.pris)+c;
        }
        else{
            
        
        
        food[l].nump-=b;
        total[l]={
            name:l,
            num:b,
            pris:food[l].prise
            
        };
        total.pris=(total.pris||0)+c;
        
        alert("تم ");
        
        }
    }
    else{
        alert("الاسم ليس موجود");
    }
    stordata(food,"kl");stordata(total,"toot");
        
}

function totall(){
    window.open("total.html");
    
    let uuu=document.getElementById("heddd");
    let uu=document.getElementById("hed2");
    let uo=document.getElementById("hed3");
    let uy=document.getElementById("hed4");
  
   
   
   for(let u in total){
       if(total[u].name){
        uuu.innerHTML+= `<p>${total[u].name}</p>`;
        uu.innerHTML+=`<p>${total[u].num}</p>`;
       uo.innerHTML+=`<p>${total[u].pris}</p>`;
       }
    
   }
    uy.innerHTML+=`<p>${total.pris}</p>`;
   
   
}

function printfood() {
    
    
    let y = document.getElementById("printfood");
    let r = document.getElementById("idf1");
    let d = document.getElementById("idf2");
    let c = document.getElementById("idf3");

   

    //y.innerHTML = '';
    //r.innerHTML = '<strong>اسم الصنف</strong><br>';
    //d.innerHTML = '<strong>الكميه الموجوده</strong><br>';
    //c.innerHTML = '<strong>السعر</strong><br>';

    let html = 0;
    for (let v in food) {
        html += 1;
        y.innerHTML += `${html}<br>`;
        r.innerHTML += `${food[v].name}<br>`;
        d.innerHTML += `${food[v].nump}<br>`;
        c.innerHTML += `${food[v].prise}<br>`;
        
    }
}
function supr() {
    
    
    let us = document.getElementById("pl");
    
    let html = 0;
      
    for (let user in sup) {
        if(sup[user].prise===undefined){
            delete sup[user];
            stordata(sup,'su');
        }
        else{
            if(sup[user]){
            html+=1;
        const div=document.createElement('div');
            div.className='it';
            div.innerHTML = `<span class="f">${html + 1}.العمليه رقم </span> <strong>الاسم:</strong> ${sup[user].name} <br> <strong>العدد:</strong> ${sup[user].num} <br> <strong>المبلغ:</strong> ${sup[user].prise}`;
            us.appendChild(div);
            
            }
            else{
                
                
            }
        //html+= `<p>${emp[user].name}</p>`;
           // htm+=`<p>${emp[user].salr}</p>`;
            //ht+=`<p>${emp[user].pass}</p>`;
        }
        
    }
    
    
    //a.innerHTML=htm;
   // w.innerHTML=ht;
    //us.innerHTML = html;
   
}

function empp(){
    let x=document.getElementById("s");
    let r ='';
    r+=`<p>${emp.null}السعر</p>`;
    x.innerHTML=r;
}
function v(){
  
    let sum=0;
    for(let y in total){
        sum+=1;
        sup[total[y].name]={
            name:total[y].name,
            num:total[y].num,
            prise:total[y].pris,
            
        }
        sup.mony = Number(sup.mony) + Number(total.pris);
        delete total[y];
    }
   
    stordata(sup, "su");
    stordata(total,"toot");
    alert("تم البيع بنجاح");
}

function g(){
    history.back();
}
function c(){
alert('ddddd');
alert('fdssa');
}
function changem(){
    let nam=document.getElementById("name").value;
    let pas=document.getElementById("old_pass").value;
        if(emp[nam]){
            if(pas===emp[nam].pass){
                let x=document.getElementById("pass").value;
                console.log(nam);
                emp[nam].pass=x;
                
                stordata(emp,'yt');
                alert("تم تغير البيانات بنجاح");
            }else{
                alert('كلمه المرور السابقه خاطئه');
        }
        }else{
            alert('لاسم ليس موجود');
        }
    
}
function check(event){
    let name=document.getElementById("b").value;
    let pass=document.getElementById("cc").value;
    let num=document.getElementById("ccc").value;
    if(emp[name].name===name&& emp[name].pass===pass){
        sup.mony-=num;
        emp[name].salr-=num;
        alert("تمت العمليه بنجاح");
    }else{
        alert("تاكد من كتابه اسم المستخدم وكلمه المرور");
    }
    stordata(emp,'yt');stordata(sup,'super');
}
window.onload = function() {
    if(document.getElementById("id")){
        
        displayu();
    }
    if (document.getElementById("printfood")){
        
            
        
        printfood();
        
    }
    if (document.getElementById("heddd")){
        totall();
    }
    
    if (document.getElementById("pl")){
        supr();
    }
    if (document.getElementById("su")){
        emppp();
    }
    if (document.getElementById("ferw")){
    let x=document.getElementById("ferw");
    let r ='';
    r+=`<span>${usernaw}</span>`;
    x.innerHTML=r;
    }
    
       
};
