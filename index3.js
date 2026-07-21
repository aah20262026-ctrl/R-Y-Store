let pricepro =document.getElementById("pricepro");
let barcodepro =document.getElementById("barcodepro");
let products =document.getElementById("products");
let namee =document.getElementById("namee");

let cancelpro =document.getElementById("cancelpro");
let avaliablepro =document.getElementById("avaliablepro");
let basicpro =document.getElementById("basicpro");
let selectt =document.getElementById("selectt");
let salespro =document.getElementById("salespro");
let profetpro =document.getElementById("profetpro");

let add2 =document.getElementById("add2");
let tb2 =document.getElementById("tb2");
let alsafe =document.getElementById("alsafe");

let mood2 = "add" ;
let i ;



let ary2 = JSON.parse(localStorage.getItem("items")) || [] ;

add2.onclick=function()
{
    let obj2 = 
    {
        pricepro : pricepro.value ,
        barcodepro : barcodepro.value ,
        products : products.value ,
        namee : namee.value ,
        cancelpro : cancelpro.value ,
        avaliablepro : avaliablepro.value ,
        basicpro : basicpro.value ,
        selectt : selectt.value ,
        salespro : salespro.value ,
        profetpro : profetpro.value ,
        alsafe : alsafe.value ,
    }
    if(mood2 === "add")
    {
        ary2.push(obj2)
        localStorage.setItem("items", JSON.stringify(ary2))
    }
    else
        {
            ary2[i] = obj2
            localStorage.setItem("items", JSON.stringify(ary2));
            mood2 = "add"
            add2.innerHTML = "Add Product"
            add2.style.backgroundColor = "#7a523d"
            add2.style.color = "white"
    }
    
pricepro.value="";
barcodepro.value="";
products.value="";
namee.value="";
cancelpro.value="";
avaliablepro.value="";
basicpro.value="";
selectt.value="";
salespro.value="";
profetpro.value="";
readdata();
}

function readdata()
{
    let table2 = '';

    ary2.forEach((item , index)=> {
        
        table2 +=
        
        `
        <tr>
        <td>${index + 1 }</td>
        <td>${item.namee}</td>
        <td>${item.products}</td>
        <td>${item.barcodepro}</td>
        <td>${item.pricepro}</td>
        <td>${item.basicpro}</td>
        <td>${item.avaliablepro}</td>
        <td>${item.cancelpro}</td>
        <td>${item.alsafe}</td>
        <td>${item.selectt}</td>
        <td>${item.salespro}</td>
        <td>${item.profetpro}</td>
                    <td><button style="background-color: rgb(211, 10, 10); border:none; border-radius: 3px; color: black; padding:8px; cursor:pointer; text-transform: uppercase;" onclick="deletedata(${index})">de</button></td>
                    <td><button style="background-color: rgb(38, 197, 14); border:none; border-radius: 3px; color: black; padding:8px; cursor:pointer; text-transform: uppercase;  onclick="updatedata(${index})">up</button></td>
                </tr>
                
                
                `
            });
    tb2.innerHTML= table2
}
readdata();


function deletedata(index)
{
    ary2.splice(index , 1)
    localStorage.setItem("items", JSON.stringify(ary2))
    readdata();
}


function updatedata(index)
{
    let data2 = ary2[index] ;

pricepro.value= data2.pricepro ;
barcodepro.value = data2.barcodepro ;
products.value= data2.products
namee.value=data2.namee ;
cancelpro.value = data2.cancelpro ;
avaliablepro.value = data2.avaliablepro ;
basicpro.value= data2.basicpro;
selectt.value= data2.selectt;
salespro.value=data2.salespro;
profetpro.value = data2.profetpro ;


add2.innerHTML="update"
add2.style.background="green"
add2.style.color = "black"
mood2 = "update"
i = index 
}


function sum1()
{
    let price = Number(pricepro.value || 0) ; 
    let basic =  Number(basicpro.value || 0) ;
    let sale = Number(salespro.value || 0)
    let total1 =sale - (price * basic) 
    profetpro.value = total1
}

function sum2()
{
    let basic =  Number(basicpro.value || 0);
    avaliablepro.value = basic

}

function sum3()
{
    let total3 = (Number(cancelpro.value) || 0) + (Number(avaliablepro.value) || 0) ;
    alsafe.value = total3
}

basicpro.oninput=function()
{
    sum1();
    sum2();
}

cancelpro.oninput=function()
{
    sum3();
}
