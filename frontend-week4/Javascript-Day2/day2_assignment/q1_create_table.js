

function buildTable(containerId,users,columns)
{
    const container=document.getElementById(containerId);
    if(!container) return;

    const table=document.createElement("table");
    const thead=document.createElement("thead")
    const tbody=document.createElement("tbody")

    const headerRow=document.createElement("tr")

    columns.forEach((col)=>{
        const th=document.createElement("th")
        th.textContent=col.label;
        headerRow.appendChild(th);
    });
    thead.append(headerRow);

    const fragment=document.createDocumentFragment();
    
    users.forEach((user,index)=>{
        const tr=document.createElement("tr")
        tr.classList.add(index%2==0? "even":"odd")
        tr.dataset.index=index
        columns.forEach((col)=>{
            const td=document.createElement("td")
            
            value=user[col.key]
            if(col.format)
            {
                value=col.format(value)
            }
            td.textContent=(value)
            td.style.border="1px solid black";
            tr.appendChild(td)
        })
       
        fragment.appendChild(tr)
        
    })
    tbody.appendChild(fragment)
    
    table.appendChild(thead)
    table.appendChild(tbody)
    table.style.border="1px solid black"

    
   container.appendChild(table)
}


const users=[
  { name: "Alice", age: 25, role: "Developer" },
  { name: "Bob", age: 30, role: "Designer" },
  { name: "Carol", age: 28, role: "Manager" },
];

const colums= [
  { key: "name", label: "Full Name" },
  { key: "age", label: "Age", format: (val) => `${val} years` },
  { key: "role", label: "Position" },
];

buildTable("app",users,colums)

console.log("hi")