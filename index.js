let myLeads=[]
const inputEl=document.getElementById("input-el")
let leadsFromLS=localStorage.getItem("myLeads")
let tabbtn=document.getElementById("tab-btn")
const inputbtn=document.getElementById("input-btn")
const ulEl=document.getElementById("ul-el")
const deletebtn=document.getElementById("delete-btn")

tabbtn.addEventListener("click",function(){
    chrome.tabs.query({active:true,currentWindow:true},function(tabs){
        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        render(myLeads)
    })
})


deletebtn.addEventListener("dblclick",function(){
    localStorage.clear()
    myLeads=[]
    render(myLeads)
})


if(leadsFromLS){
    myLeads=JSON.parse(leadsFromLS)
    render(myLeads)
}


inputbtn.addEventListener("click",function() {
    myLeads.push(inputEl.value)
    inputEl.value=""
    localStorage.setItem("myLeads",JSON.stringify(myLeads))
    render(myLeads)
    console.log(localStorage.getItem("myLeads"))
})


function render(leads){
    let a=""
    for(let i=0;i<leads.length;i++){
        // a+="<li><a target='_blank' href='"+myLeads[i]+"'>"+myLeads[i]+"</a></li>"
        a+=`<li><a target='_blank' href='${leads[i]}'>${leads[i]}</a></li>`
    }
    ulEl.innerHTML=a    
}

