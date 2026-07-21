let phoneclent = document.getElementById("phoneclent");
let cityclent = document.getElementById("cityclent");
let statusorder = document.getElementById("statusorder");
let nameclent = document.getElementById("nameclent");
let countitem = document.getElementById("countitem");
let totalorder = document.getElementById("totalorder");
let noteorder = document.getElementById("noteorder");
let dateorder = document.getElementById("dateorder");
let typeitem = document.getElementById("typeitem");
let pricedelevary = document.getElementById("pricedelevary");
let paymentorder = document.getElementById("paymentorder");

let tbody = document.getElementById("tbody");
let add = document.getElementById("add");

let index2 ;
let mood = "add"

let ary = JSON.parse(localStorage.getItem("pro")) || [] ;

$("button").click(function(){
    let obj =
    {
        phoneclent  : phoneclent.value ,
        cityclent   : cityclent.value ,
        statusorder : statusorder.value ,
        nameclent   : nameclent.value ,
        countitem   : countitem.value ,
        totalorder  : totalorder.value ,
        noteorder   : noteorder.value ,
        dateorder   : dateorder.value ,
        typeitem    : typeitem.value ,
        pricedelevary : pricedelevary.value ,
        paymentorder : paymentorder.value ,
    }
    if(mood === "add")
    {
        ary.push(obj)   
        localStorage.setItem("pro" , JSON.stringify(ary))
    }
    else
    {
        ary[index2]=obj
        localStorage.setItem("pro" , JSON.stringify(ary))
        add.innerHTML ="Add Product"
        add.style.background="#7a523d"
        add.style.color="white"
    }
    
        phoneclent.value = '';   
        cityclent.value = '';
        statusorder.value = '';
        nameclent.value = '';
        countitem.value = '';
        totalorder.value = '';
        noteorder.value = '';
        dateorder.value = '';
        typeitem.value = '';
        pricedelevary.value = '';
        paymentorder.value = '';

        readdata();
    })


function readdata()
{
    let table = ''
    
    ary.forEach((e , index)=>{
        table += 
        `
        <tr>
        <td>${e.dateorder}</td>
            <td>${e.nameclent}</td>
            <td>${e.phoneclent}</td>
            <td>${e.typeitem}</td>
            <td>${e.countitem}</td>
            <td>${e.cityclent}</td>
            <td>${e.pricedelevary}</td>
            <td>${e.totalorder}</td>
            <td>${e.statusorder}</td>
            <td>${e.paymentorder}</td>
            <td>${e.noteorder}</td>
            <td><button style="background-color: rgb(211, 10, 10); border-radius: 3px; color: black; padding:8px; cursor:pointer; text-transform: uppercase;" id="delete" onclick="deletedata(${index})">de</button></td>
            <td><button style="background-color: rgb(38, 197, 14); border-radius: 3px; color: black; padding:8px; cursor:pointer; text-transform: uppercase;" id="update" onclick="updatedata(${index})">up</button></td>
            </tr>
        `
    })
    tbody.innerHTML =table
}
readdata();

function deletedata(index)
{
    ary.splice(index,1);
    localStorage.setItem("pro" , JSON.stringify(ary))
    readdata();
}

function updatedata(index)
{
    let data = ary[index]

    dateorder.value = data.dateorder ;
    nameclent.value = data.nameclent ;
    phoneclent.value = data.phoneclent ;
    typeitem.value = data.typeitem ;
    countitem.value = data.countitem ;
    cityclent.value = data.cityclent ;
    pricedelevary.value = data.pricedelevary ;
    totalorder.value = data.totalorder ;
    statusorder.value = data.statusorder ;
    paymentorder.value = data.paymentorder ;

    index2 = index
    mood = "update"
    add.innerHTML="update"
    add.style.background="green"
    add.style.color="black"
    
}


