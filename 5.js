
const message=document.getElementById("message");
const table=document.getElementById("table");
const URL=https://dtjj8rzg-3007.eun1.devtunnels.ms/;

async function getData(){

    try {
        const respons=await fetch(URL);

        message.textContent="loding......";

        if(!respons.ok){
            throw new Error("not successfully response");
        }
    
        const diseases=respons.json();

        table.innerHTML="";

        diseases.forEach((disease,index)=>{
          
            const row=document.createElement("tr");
            row.innerHTML=`
            <td> ${index+1}</td>
            <td> ${disease.name}</td>
            `
            table.appendChild(row);

        })

      



        
    } catch (error) {
        message.textContent=error;
        
    }



}