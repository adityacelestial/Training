function renderList(containerId, items, batchSize) {

    const container=document.getElementById(containerId)

    if(!container) return;
    console.log(`Total number of items were ${items.length}`)
    const ul=document.createElement("ul")

    let start=0;
    let total=items.length;

    container.append(ul)
    const startTime=performance.now()

    function renderBatch()
    {
        const fragment=document.createDocumentFragment();

        let count=0;

        while(count<batchSize && start<total)
        {
            const li=document.createElement("li")
            li.textContent=items[start].text
            li.dataset.id=items[start].id
            fragment.appendChild(li)
            count++;
            start++;
        }
        ul.appendChild(fragment)
        console.log(`Rendered ${start}/${total}`)

         if (start < total) {
            requestAnimationFrame(renderBatch);
        } else {
        const endTime = performance.now();
        console.log(`Done in ${(endTime - startTime).toFixed(2)} ms`);
        }
    }
   
    requestAnimationFrame(renderBatch)
}

const items = Array.from({ length: 10000 }, (_, i) => ({
  id: i + 1,
  text: `Item ${i + 1}`,
}));

renderList("list-container", items, 500);


